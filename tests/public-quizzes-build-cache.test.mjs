import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import * as publicQuizzes from "../src/lib/publicQuizzes.ts";

function makeUuid(index) {
  const hex = index.toString(16).padStart(12, "0");
  return `00000000-0000-4000-8000-${hex}`;
}

function makeRawQuizRow(index, overrides = {}) {
  const id = overrides.id ?? makeUuid(index);
  return {
    id,
    title: `De thi mau so ${index}`,
    description: `Mo ta de thi mau so ${index}`,
    category: "math",
    difficulty: "medium",
    tags: ["toan", "thpt"],
    questions: Array.from({ length: 5 }, (_, qIdx) => ({
      id: `q-${qIdx + 1}`,
      question: `Cau hoi ${qIdx + 1} cua de ${index}?`,
      questionType: "mcq",
      options: ["Dap an A", "Dap an B", "Dap an C", "Dap an D"],
      correctAnswer: 0,
    })),
    usage_count: 10,
    attempts: 5,
    created_at: "2026-12-01T00:00:00.000Z",
    updated_at: "2026-12-10T00:00:00.000Z",
    ...overrides,
  };
}

async function withMockedEnvAndFetch(envOverrides, mockFetch, fn) {
  const originalFetch = globalThis.fetch;
  const savedEnv = {};
  const keys = [
    "NEXT_PUBLIC_SUPABASE_URL",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    "REQUIRE_SUPABASE_STATIC_EXPORT",
    "NEXT_PHASE",
    "NODE_ENV",
    "PUBLIC_QUIZZES_BUILD_CACHE_PATH",
  ];
  let tempCacheDir = null;
  const effectiveOverrides = { ...envOverrides };
  if (!("PUBLIC_QUIZZES_BUILD_CACHE_PATH" in effectiveOverrides)) {
    tempCacheDir = mkdtempSync(path.join(os.tmpdir(), "quizken-cache-test-"));
    effectiveOverrides.PUBLIC_QUIZZES_BUILD_CACHE_PATH = path.join(
      tempCacheDir,
      "public-quizzes-build-cache.json",
    );
  }
  for (const key of keys) {
    savedEnv[key] = process.env[key];
    if (key in effectiveOverrides) {
      if (effectiveOverrides[key] === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = effectiveOverrides[key];
      }
    }
  }
  if (mockFetch) globalThis.fetch = mockFetch;
  publicQuizzes.resetPublicQuizzesCache();
  try {
    return await fn();
  } finally {
    globalThis.fetch = originalFetch;
    for (const key of keys) {
      if (savedEnv[key] === undefined) delete process.env[key];
      else process.env[key] = savedEnv[key];
    }
    publicQuizzes.resetPublicQuizzesCache();
    if (tempCacheDir) rmSync(tempCacheDir, { recursive: true, force: true });
  }
}

test("[OptA-1] retries transient HTTP 500/429 up to 3 attempts and fails fast after retries exhaust", async () => {
  const rows = [makeRawQuizRow(201), makeRawQuizRow(202)];
  let attempts = 0;

  await withMockedEnvAndFetch(
    {
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-test-key",
    },
    async () => {
      attempts += 1;
      if (attempts < 3) {
        return new Response("Internal Server Error", { status: attempts === 1 ? 500 : 429 });
      }
      return new Response(JSON.stringify(rows), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    },
    async () => {
      const slugs = await publicQuizzes.fetchPublicQuizSlugs();
      assert.equal(slugs.length, 2);
      assert.equal(attempts, 3, "should succeed on 3rd attempt after two transient 500/429 errors");
    },
  );

  let persistentAttempts = 0;
  await withMockedEnvAndFetch(
    {
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-test-key",
    },
    async () => {
      persistentAttempts += 1;
      return new Response("Internal Server Error", { status: 500 });
    },
    async () => {
      await assert.rejects(() => publicQuizzes.fetchPublicQuizSlugs(), /500/);
      assert.equal(persistentAttempts, 3, "must exhaust exactly 3 attempts before failing fast");
    },
  );
});

test("[OptA-2] cross-worker disk cache serves fresh worker processes with 0 extra fetches during production build", async () => {
  const rows = [makeRawQuizRow(301), makeRawQuizRow(302), makeRawQuizRow(303)];
  const slugs = rows.map((row) => publicQuizzes.buildQuizSlug(row.title, row.id));
  const tempDir = mkdtempSync(path.join(os.tmpdir(), "quizken-disk-cache-"));
  const cachePath = path.join(tempDir, "public-quizzes-build-cache.json");
  let fetchCount = 0;

  try {
    await withMockedEnvAndFetch(
      {
        NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
        NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-test-key",
        NEXT_PHASE: "phase-production-build",
        NODE_ENV: "production",
        PUBLIC_QUIZZES_BUILD_CACHE_PATH: cachePath,
      },
      async () => {
        fetchCount += 1;
        return new Response(JSON.stringify(rows), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
      async () => {
        const generated = await publicQuizzes.fetchPublicQuizSlugs();
        assert.equal(generated.length, 3);
        assert.equal(fetchCount, 1);
        assert.equal(existsSync(cachePath), true, "build worker must write disk cache atomically");

        publicQuizzes.resetPublicQuizzesCache();
        const detail1 = await publicQuizzes.fetchPublicQuizBySlug(slugs[0]);
        const detail2 = await publicQuizzes.fetchPublicQuizBySlug(slugs[2]);
        assert.equal(detail1?.id, rows[0].id);
        assert.equal(detail2?.id, rows[2].id);
        assert.equal(
          fetchCount,
          1,
          `Worker 2 must read cross-worker disk cache with 0 extra fetches, got ${fetchCount}`,
        );
      },
    );
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
});

test("[OptA-3] safely ignores corrupt, expired (>5 min), or URL-mismatched disk cache and refetches cleanly", async () => {
  const rows = [makeRawQuizRow(401)];
  const tempDir = mkdtempSync(path.join(os.tmpdir(), "quizken-corrupt-cache-"));
  const cachePath = path.join(tempDir, "public-quizzes-build-cache.json");

  try {
    writeFileSync(cachePath, "{not-valid-json", "utf8");
    let fetchCount = 0;
    await withMockedEnvAndFetch(
      {
        NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
        NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-test-key",
        NEXT_PHASE: "phase-production-build",
        NODE_ENV: "production",
        PUBLIC_QUIZZES_BUILD_CACHE_PATH: cachePath,
      },
      async () => {
        fetchCount += 1;
        return new Response(JSON.stringify(rows), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
      async () => {
        const result = await publicQuizzes.fetchPublicQuizSlugs();
        assert.equal(result.length, 1);
        assert.equal(fetchCount, 1, "corrupt disk cache must trigger clean refetch");
      },
    );

    const freshPayload = JSON.parse(readFileSync(cachePath, "utf8"));
    freshPayload.createdAt = Date.now() - 10 * 60 * 1000;
    writeFileSync(cachePath, JSON.stringify(freshPayload), "utf8");
    fetchCount = 0;
    await withMockedEnvAndFetch(
      {
        NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
        NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-test-key",
        NEXT_PHASE: "phase-production-build",
        NODE_ENV: "production",
        PUBLIC_QUIZZES_BUILD_CACHE_PATH: cachePath,
      },
      async () => {
        fetchCount += 1;
        return new Response(JSON.stringify(rows), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
      async () => {
        const result = await publicQuizzes.fetchPublicQuizSlugs();
        assert.equal(result.length, 1);
        assert.equal(fetchCount, 1, "expired disk cache (>5 min) must trigger clean refetch");
      },
    );

    fetchCount = 0;
    await withMockedEnvAndFetch(
      {
        NEXT_PUBLIC_SUPABASE_URL: "https://other-project.supabase.co",
        NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-test-key",
        NEXT_PHASE: "phase-production-build",
        NODE_ENV: "production",
        PUBLIC_QUIZZES_BUILD_CACHE_PATH: cachePath,
      },
      async () => {
        fetchCount += 1;
        return new Response(JSON.stringify(rows), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
      async () => {
        const result = await publicQuizzes.fetchPublicQuizSlugs();
        assert.equal(result.length, 1);
        assert.equal(fetchCount, 1, "disk cache for another Supabase URL must not be reused");
      },
    );
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
});
