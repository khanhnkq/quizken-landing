import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import * as publicQuizzes from "../src/lib/publicQuizzes.ts";

const root = new URL("../", import.meta.url);
const read = (relativePath) =>
  readFileSync(new URL(relativePath, root), "utf8");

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
    tempCacheDir = mkdtempSync(path.join(os.tmpdir(), "quizken-quiz-test-"));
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
  if (mockFetch) {
    globalThis.fetch = mockFetch;
  }
  if (typeof publicQuizzes.resetPublicQuizzesCache === "function") {
    publicQuizzes.resetPublicQuizzesCache();
  }
  try {
    return await fn();
  } finally {
    globalThis.fetch = originalFetch;
    for (const key of keys) {
      if (savedEnv[key] === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = savedEnv[key];
      }
    }
    if (typeof publicQuizzes.resetPublicQuizzesCache === "function") {
      publicQuizzes.resetPublicQuizzesCache();
    }
    if (tempCacheDir) {
      rmSync(tempCacheDir, { recursive: true, force: true });
    }
  }
}

test("[P1-1] fetchPublicQuizSlugs paginates across >100 rows without silently capping at 100", async () => {
  const totalRows = 620;
  const allRows = Array.from({ length: totalRows }, (_, i) => makeRawQuizRow(i + 1));
  const requestedOffsets = [];

  await withMockedEnvAndFetch(
    {
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-test-key",
      REQUIRE_SUPABASE_STATIC_EXPORT: undefined,
    },
    async (url) => {
      const parsed = new URL(String(url));
      const limit = Number(parsed.searchParams.get("limit") || "0");
      const offset = Number(parsed.searchParams.get("offset") || "0");
      requestedOffsets.push({ limit, offset });
      const slice = allRows.slice(offset, offset + limit);
      return new Response(JSON.stringify(slice), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    },
    async () => {
      const slugs = await publicQuizzes.fetchPublicQuizSlugs();
      assert.equal(slugs.length, totalRows, "must fetch all rows across multiple pages");
      assert.equal(
        requestedOffsets[0].limit,
        200,
        "must paginate with safe 200-row page size to avoid PostgREST statement timeouts",
      );
      assert.deepEqual(
        requestedOffsets.map((r) => r.offset),
        [0, 200, 400, 600],
        "expected 4 sequential 200-row pages for 620 rows",
      );
    },
  );
});

test("[P1-1] throws loudly when Supabase env vars are set and upstream returns non-2xx or network error", async () => {
  await withMockedEnvAndFetch(
    {
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-test-key",
      REQUIRE_SUPABASE_STATIC_EXPORT: undefined,
    },
    async () => new Response("Service Unavailable", { status: 503 }),
    async () => {
      await assert.rejects(
        () => publicQuizzes.fetchPublicQuizSlugs(),
        /503|Supabase|fetch/i,
      );
    },
  );

  await withMockedEnvAndFetch(
    {
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-test-key",
      REQUIRE_SUPABASE_STATIC_EXPORT: undefined,
    },
    async () => {
      throw new Error("ECONNRESET");
    },
    async () => {
      await assert.rejects(
        () => publicQuizzes.fetchPublicQuizBySlug(`de-thi--${makeUuid(1)}`),
        /ECONNRESET|Supabase|fetch/i,
      );
    },
  );
});

test("[P1-1] throws loudly when REQUIRE_SUPABASE_STATIC_EXPORT=1 is set without credentials", async () => {
  await withMockedEnvAndFetch(
    {
      NEXT_PUBLIC_SUPABASE_URL: undefined,
      NEXT_PUBLIC_SUPABASE_ANON_KEY: undefined,
      REQUIRE_SUPABASE_STATIC_EXPORT: "1",
    },
    async () => {
      throw new Error("should not call fetch when credentials missing");
    },
    async () => {
      await assert.rejects(
        () => publicQuizzes.fetchPublicQuizSlugs(),
        /REQUIRE_SUPABASE_STATIC_EXPORT|Supabase/i,
      );
    },
  );
});

test("[P1-1] allows offline empty fallback only when Supabase credentials and REQUIRE flag are absent", async () => {
  await withMockedEnvAndFetch(
    {
      NEXT_PUBLIC_SUPABASE_URL: undefined,
      NEXT_PUBLIC_SUPABASE_ANON_KEY: undefined,
      REQUIRE_SUPABASE_STATIC_EXPORT: undefined,
    },
    async () => {
      throw new Error("should not call fetch in offline mode");
    },
    async () => {
      const slugs = await publicQuizzes.fetchPublicQuizSlugs();
      assert.deepEqual(slugs, []);
    },
  );
});

test("[P1-2] deduplicates build-time fetches across slugs, list, and per-slug detail lookups", async () => {
  const rows = [makeRawQuizRow(1), makeRawQuizRow(2), makeRawQuizRow(3)];
  let fetchCount = 0;

  await withMockedEnvAndFetch(
    {
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-test-key",
      REQUIRE_SUPABASE_STATIC_EXPORT: undefined,
    },
    async () => {
      fetchCount += 1;
      return new Response(JSON.stringify(rows), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    },
    async () => {
      assert.equal(
        typeof publicQuizzes.resetPublicQuizzesCache,
        "function",
        "must expose resetPublicQuizzesCache for deterministic build cache control",
      );

      const slugs = await publicQuizzes.fetchPublicQuizSlugs();
      const list = await publicQuizzes.fetchPublicQuizzes(60);
      const detailA = await publicQuizzes.fetchPublicQuizBySlug(slugs[0].slug);
      const detailB = await publicQuizzes.fetchPublicQuizBySlug(slugs[0].slug);
      const detailC = await publicQuizzes.fetchPublicQuizBySlug(slugs[1].slug);

      assert.equal(slugs.length, 3);
      assert.equal(list.length, 3);
      assert.equal(detailA?.id, makeUuid(1));
      assert.equal(detailB?.id, makeUuid(1));
      assert.equal(detailC?.id, makeUuid(2));
      assert.equal(
        fetchCount,
        1,
        `expected exactly 1 underlying Supabase fetch across all build-time callers, got ${fetchCount}`,
      );
    },
  );
});

test("[P1-2] deduplicates standalone fetchPublicQuizBySlug calls (generateMetadata + page render)", async () => {
  const row = makeRawQuizRow(7);
  const slug = publicQuizzes.buildQuizSlug(row.title, row.id);
  let fetchCount = 0;

  await withMockedEnvAndFetch(
    {
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-test-key",
      REQUIRE_SUPABASE_STATIC_EXPORT: undefined,
    },
    async () => {
      fetchCount += 1;
      return new Response(JSON.stringify([row]), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    },
    async () => {
      const [metaQuiz, pageQuiz] = await Promise.all([
        publicQuizzes.fetchPublicQuizBySlug(slug),
        publicQuizzes.fetchPublicQuizBySlug(slug),
      ]);
      assert.equal(metaQuiz?.id, row.id);
      assert.equal(pageQuiz?.id, row.id);
      assert.equal(
        fetchCount,
        1,
        `expected 1 fetch for concurrent metadata + page calls, got ${fetchCount}`,
      );
    },
  );
});

test("[P2-R2] fresh Next.js build worker eagerly batches fetchPublicQuizBySlug across multiple slugs into 1 list fetch", async () => {
  const rows = [makeRawQuizRow(101), makeRawQuizRow(102), makeRawQuizRow(103)];
  const slugs = rows.map((row) => publicQuizzes.buildQuizSlug(row.title, row.id));
  const requestedUrls = [];

  await withMockedEnvAndFetch(
    {
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-test-key",
      REQUIRE_SUPABASE_STATIC_EXPORT: undefined,
      NEXT_PHASE: "phase-production-build",
      NODE_ENV: "production",
    },
    async (url) => {
      requestedUrls.push(String(url));
      return new Response(JSON.stringify(rows), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    },
    async () => {
      const [quiz1, quiz2, quiz3, missing] = await Promise.all([
        publicQuizzes.fetchPublicQuizBySlug(slugs[0]),
        publicQuizzes.fetchPublicQuizBySlug(slugs[1]),
        publicQuizzes.fetchPublicQuizBySlug(slugs[2]),
        publicQuizzes.fetchPublicQuizBySlug(`khong-ton-tai--${makeUuid(999)}`),
      ]);

      assert.equal(quiz1?.id, rows[0].id);
      assert.equal(quiz2?.id, rows[1].id);
      assert.equal(quiz3?.id, rows[2].id);
      assert.equal(missing, null);
      assert.equal(
        requestedUrls.length,
        1,
        `expected exactly 1 batched list fetch in a fresh build worker, got ${requestedUrls.length}`,
      );
      assert.doesNotMatch(
        requestedUrls[0],
        /&id=eq\./,
        "fresh build worker must fire a paginated batch query, not per-slug id=eq queries",
      );
    },
  );
});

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
      await assert.rejects(
        () => publicQuizzes.fetchPublicQuizSlugs(),
        /500/,
      );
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
        // Worker 1 (generateStaticParams) populates disk cache
        const generated = await publicQuizzes.fetchPublicQuizSlugs();
        assert.equal(generated.length, 3);
        assert.equal(fetchCount, 1);
        assert.equal(existsSync(cachePath), true, "build worker must write disk cache atomically");

        // Simulate Worker 2 (brand-new process with empty in-memory cache)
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
    // Case 1: corrupt JSON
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

    // Case 2: expired (> 5 min old)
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

    // Case 3: different Supabase URL hash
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

test("[P2-1] extractQuizIdFromSlug safely handles malformed percent-encoding and rejects non-UUIDs", () => {
  assert.doesNotThrow(() => publicQuizzes.extractQuizIdFromSlug("%E0%A4%A"));
  assert.equal(publicQuizzes.extractQuizIdFromSlug("%E0%A4%A"), null);
  assert.equal(publicQuizzes.extractQuizIdFromSlug("foo--%ZZinvalid"), null);
  assert.equal(publicQuizzes.extractQuizIdFromSlug("../../../etc/passwd"), null);
  assert.equal(
    publicQuizzes.extractQuizIdFromSlug("slug--not-a-uuid;drop-table"),
    null,
  );
  assert.equal(
    publicQuizzes.extractQuizIdFromSlug(`valid-slug--${makeUuid(42).toUpperCase()}`),
    makeUuid(42),
  );
});

test("[P2-1] rejects rows with non-UUID ids and produces path-safe slugs only", async () => {
  const validRow = makeRawQuizRow(10);
  const badIdRow = makeRawQuizRow(11, { id: "../../evil/path" });

  await withMockedEnvAndFetch(
    {
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-test-key",
      REQUIRE_SUPABASE_STATIC_EXPORT: undefined,
    },
    async () =>
      new Response(JSON.stringify([validRow, badIdRow]), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    async () => {
      const slugs = await publicQuizzes.fetchPublicQuizSlugs();
      assert.equal(slugs.length, 1);
      assert.match(
        slugs[0].slug,
        /^[a-z0-9-]+--[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
      );
    },
  );
});

test("[P2-2] /kho-de/[slug] omits __fallback when slugs exist and marks offline __fallback noindex with distinct title", () => {
  const detailSource = read("src/app/kho-de/[slug]/page.tsx");
  assert.match(detailSource, /slug === FALLBACK_STATIC_SLUG/);
  assert.match(detailSource, /noIndex:\s*true/);
  assert.match(
    detailSource,
    /if\s*\(\s*slug === FALLBACK_STATIC_SLUG\s*\)[\s\S]{0,250}buildMetadata\(/,
    "generateMetadata must handle FALLBACK_STATIC_SLUG explicitly without fetching or reusing main title",
  );
  assert.doesNotMatch(
    detailSource,
    /Kho Đề Thi Trắc Nghiệm Cộng Đồng Có Đáp Án Miễn Phí/,
    "__fallback must not duplicate the main /kho-de page title",
  );
});

test("[P2-4] /kho-de renders static quizzes immediately and hydrates fresh quizzes on mount via client wrapper", () => {
  const pageSource = read("src/app/kho-de/page.tsx");
  const liveComponentPath = "src/components/kho-de/KhoDeLiveExplorer.tsx";
  assert.equal(
    existsSync(new URL(liveComponentPath, root)),
    true,
    "KhoDeLiveExplorer.tsx client wrapper must exist",
  );
  assert.match(pageSource, /KhoDeLiveExplorer/);

  const liveSource = read(liveComponentPath);
  assert.match(liveSource, /^["']use client["'];/m);
  assert.match(liveSource, /useEffect/);
  assert.match(liveSource, /fetchPublicQuizzesClient/);
  assert.match(liveSource, /KhoDeExplorer/);
  assert.equal(
    typeof publicQuizzes.fetchPublicQuizzesClient,
    "function",
    "publicQuizzes must export fetchPublicQuizzesClient for safe browser refresh",
  );
});

test("[P2-4] fetchPublicQuizzesClient returns fresh quizzes on 200 and falls back to null silently on error", async () => {
  const row = makeRawQuizRow(99);
  await withMockedEnvAndFetch(
    {
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-test-key",
    },
    async () =>
      new Response(JSON.stringify([row]), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    async () => {
      const fresh = await publicQuizzes.fetchPublicQuizzesClient(60);
      assert.equal(fresh?.length, 1);
      assert.equal(fresh?.[0].id, row.id);
    },
  );

  await withMockedEnvAndFetch(
    {
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-test-key",
    },
    async () => {
      throw new Error("offline");
    },
    async () => {
      const fresh = await publicQuizzes.fetchPublicQuizzesClient(60);
      assert.equal(fresh, null);
    },
  );
});
