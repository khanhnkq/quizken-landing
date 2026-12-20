import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import * as publicQuizzes from "../src/lib/publicQuizzes.ts";

const root = new URL("../", import.meta.url);

function makeUuid(index) {
  const hex = index.toString(16).padStart(12, "0");
  return `00000000-0000-4000-8000-${hex}`;
}

function makeSummaryRow(index, overrides = {}) {
  return {
    id: overrides.id ?? makeUuid(index),
    title: `De thi tom tat so ${index}`,
    description: `Mo ta de thi tom tat so ${index}`,
    category: "math",
    difficulty: "medium",
    tags: ["toan", "thpt"],
    question_count: 15,
    usage_count: 12,
    attempts: 7,
    created_at: "2026-12-01T00:00:00.000Z",
    updated_at: "2026-12-19T00:00:00.000Z",
    ...overrides,
  };
}

function makeDetailRow(index, questionTotal = 12, overrides = {}) {
  return {
    ...makeSummaryRow(index, { question_count: questionTotal }),
    questions: Array.from({ length: questionTotal }, (_, qIdx) => ({
      id: `q-${qIdx + 1}`,
      question: `Cau hoi ${qIdx + 1} cua de ${index}?`,
      questionType: "mcq",
      options: ["Dap an A", "Dap an B", "Dap an C", "Dap an D"],
      correctAnswer: 0,
    })),
    ...overrides,
  };
}

async function withEnvAndFetch(envOverrides, mockFetch, fn) {
  const originalFetch = globalThis.fetch;
  const saved = {};
  const keys = [
    "NEXT_PUBLIC_SUPABASE_URL",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    "REQUIRE_SUPABASE_STATIC_EXPORT",
    "NEXT_PHASE",
    "NODE_ENV",
    "PUBLIC_QUIZZES_BUILD_CACHE_PATH",
  ];
  let tempDir = null;
  const effective = { ...envOverrides };
  if (!("PUBLIC_QUIZZES_BUILD_CACHE_PATH" in effective)) {
    tempDir = mkdtempSync(path.join(os.tmpdir(), "quizken-qopt-test-"));
    effective.PUBLIC_QUIZZES_BUILD_CACHE_PATH = path.join(
      tempDir,
      "public-quizzes-build-cache.json",
    );
  }
  for (const key of keys) {
    saved[key] = process.env[key];
    if (key in effective) {
      if (effective[key] === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = effective[key];
      }
    }
  }
  if (mockFetch) globalThis.fetch = mockFetch;
  publicQuizzes.resetPublicQuizzesCache();
  try {
    return await fn(effective.PUBLIC_QUIZZES_BUILD_CACHE_PATH);
  } finally {
    globalThis.fetch = originalFetch;
    for (const key of keys) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
    publicQuizzes.resetPublicQuizzesCache();
    if (tempDir) rmSync(tempDir, { recursive: true, force: true });
  }
}

test("[Phase1-DB] fetchPublicQuizzesClient omits heavy questions JSONB, uses question_count, and matches composite index order", async () => {
  const requestedUrls = [];
  const rows = [
    makeSummaryRow(1, { question_count: 20 }),
    makeSummaryRow(2, { question_count: 3 }),
    makeSummaryRow(3, { title: "kubet casino 18+", question_count: 15 }),
  ];

  await withEnvAndFetch(
    {
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
    },
    async (url) => {
      requestedUrls.push(new URL(String(url)));
      return new Response(JSON.stringify(rows), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    },
    async () => {
      const summaries = await publicQuizzes.fetchPublicQuizzesClient(60);
      assert.equal(requestedUrls.length, 1);

      const params = requestedUrls[0].searchParams;
      const selectCols = (params.get("select") || "").split(",");
      assert.equal(
        selectCols.includes("questions"),
        false,
        "fetchPublicQuizzesClient must NOT select heavy questions JSONB column",
      );
      assert.equal(
        selectCols.includes("question_count"),
        true,
        "fetchPublicQuizzesClient must select lightweight question_count column",
      );
      assert.equal(params.get("is_public"), "eq.true");
      assert.equal(params.get("status"), "eq.completed");
      assert.equal(params.get("question_count"), "gte.5");
      assert.equal(
        params.get("order"),
        "updated_at.desc.nullslast,created_at.desc,id.asc",
        "ordering must match idx_quizzes_public_completed_updated_created_id exactly",
      );
      assert.equal(params.get("limit"), "60");

      assert.equal(summaries?.length, 1);
      assert.equal(summaries?.[0].id, makeUuid(1));
      assert.equal(summaries?.[0].questionCount, 20);
    },
  );
});

test("[Phase1-DB] standalone fetchPublicQuizzes outside production build uses lightweight summary projection without questions JSONB", async () => {
  const requestedUrls = [];
  const rows = [makeSummaryRow(11, { question_count: 18 }), makeSummaryRow(12, { question_count: 10 })];

  await withEnvAndFetch(
    {
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
      NEXT_PHASE: undefined,
      NODE_ENV: "development",
    },
    async (url) => {
      requestedUrls.push(new URL(String(url)));
      return new Response(JSON.stringify(rows), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    },
    async () => {
      const summaries = await publicQuizzes.fetchPublicQuizzes(60);
      assert.equal(requestedUrls.length, 1);
      const selectCols = (requestedUrls[0].searchParams.get("select") || "").split(",");
      assert.equal(
        selectCols.includes("questions"),
        false,
        "standalone summary list query must not fetch full questions JSONB blobs",
      );
      assert.equal(selectCols.includes("question_count"), true);
      assert.equal(
        requestedUrls[0].searchParams.get("order"),
        "updated_at.desc.nullslast,created_at.desc,id.asc",
      );
      assert.equal(summaries.length, 2);
      assert.equal(summaries[0].questionCount, 18);
    },
  );
});

test("[Phase1-DB] build-time detail pagination uses safe 100-row batch size and preserves total questionCount while capping preview questions to 8", async () => {
  const totalRows = 250;
  const allRows = Array.from({ length: totalRows }, (_, i) => makeDetailRow(i + 1, 15));
  const pages = [];

  await withEnvAndFetch(
    {
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
      NEXT_PHASE: "phase-production-build",
      NODE_ENV: "production",
    },
    async (url) => {
      const parsed = new URL(String(url));
      const limit = Number(parsed.searchParams.get("limit") || "0");
      const offset = Number(parsed.searchParams.get("offset") || "0");
      pages.push({ limit, offset, order: parsed.searchParams.get("order") });
      return new Response(JSON.stringify(allRows.slice(offset, offset + limit)), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    },
    async () => {
      const slugs = await publicQuizzes.fetchPublicQuizSlugs();
      assert.equal(slugs.length, totalRows);
      assert.deepEqual(
        pages.map((p) => ({ limit: p.limit, offset: p.offset })),
        [
          { limit: 100, offset: 0 },
          { limit: 100, offset: 100 },
          { limit: 100, offset: 200 },
        ],
        "build-time full-detail query must use safe 100-row pages to stay below anon 3s timeout",
      );
      assert.equal(pages[0].order, "updated_at.desc.nullslast,created_at.desc,id.asc");

      const detail = await publicQuizzes.fetchPublicQuizBySlug(slugs[0].slug);
      assert.equal(detail?.questionCount, 15, "questionCount must reflect full quiz length");
      assert.equal(
        detail?.questions.length,
        8,
        "stored preview questions should be capped to the 8 questions rendered by /kho-de/[slug]",
      );
    },
  );
});

test("[Phase1-DB] cross-worker lockfile deduplicates two concurrent Node workers launched 33ms apart into 1 Supabase fetch", async () => {
  const tempDir = mkdtempSync(path.join(os.tmpdir(), "quizken-lock-test-"));
  const cachePath = path.join(tempDir, "public-quizzes-build-cache.json");
  const counterFile = path.join(tempDir, "fetch-count.txt");
  writeFileSync(counterFile, "0", "utf8");

  const workerScript = `
    import { appendFileSync } from "node:fs";
    import * as pq from ${JSON.stringify(new URL("../src/lib/publicQuizzes.ts", import.meta.url).href)};
    const row = {
      id: "00000000-0000-4000-8000-000000000001",
      title: "De thi dong bo worker",
      description: "Mo ta de thi",
      category: "math",
      difficulty: "medium",
      tags: ["toan"],
      question_count: 5,
      usage_count: 3,
      attempts: 2,
      created_at: "2026-12-01T00:00:00.000Z",
      updated_at: "2026-12-19T00:00:00.000Z",
      questions: Array.from({ length: 5 }, (_, i) => ({
        id: "q-" + (i + 1),
        question: "Cau " + (i + 1),
        questionType: "mcq",
        options: ["A", "B", "C", "D"],
        correctAnswer: 0,
      })),
    };
    globalThis.fetch = async () => {
      appendFileSync(${JSON.stringify(counterFile)}, "1", "utf8");
      await new Promise((r) => setTimeout(r, 200));
      return new Response(JSON.stringify([row]), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    };
    const slugs = await pq.fetchPublicQuizSlugs();
    process.stdout.write(JSON.stringify({ count: slugs.length }));
  `;

  const env = {
    ...process.env,
    NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
    NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
    NEXT_PHASE: "phase-production-build",
    NODE_ENV: "production",
    PUBLIC_QUIZZES_BUILD_CACHE_PATH: cachePath,
  };

  const runWorker = () =>
    new Promise((resolve, reject) => {
      const child = spawn(process.execPath, ["--input-type=module", "-e", workerScript], {
        env,
        stdio: ["ignore", "pipe", "pipe"],
      });
      let stdout = "";
      let stderr = "";
      child.stdout.on("data", (d) => {
        stdout += String(d);
      });
      child.stderr.on("data", (d) => {
        stderr += String(d);
      });
      child.on("close", (code) => {
        if (code !== 0) reject(new Error(`Worker exited ${code}: ${stderr}`));
        else resolve(JSON.parse(stdout));
      });
    });

  try {
    const p1 = runWorker();
    await new Promise((r) => setTimeout(r, 33));
    const p2 = runWorker();
    const [r1, r2] = await Promise.all([p1, p2]);

    assert.equal(r1.count, 1);
    assert.equal(r2.count, 1);
    const fetchMarkers = readFileSync(counterFile, "utf8").replace(/^0/, "");
    assert.equal(
      fetchMarkers.length,
      1,
      `expected exactly 1 upstream Supabase fetch across two workers started 33ms apart, got ${fetchMarkers.length}`,
    );
    assert.equal(existsSync(`${cachePath}.lock`), false, "lockfile must be cleaned up after completion");
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
});

test("[Phase1-DB] recovers cleanly from stale lockfile left by a dead worker process", async () => {
  const tempDir = mkdtempSync(path.join(os.tmpdir(), "quizken-stale-lock-"));
  const cachePath = path.join(tempDir, "public-quizzes-build-cache.json");
  const lockPath = `${cachePath}.lock`;
  writeFileSync(lockPath, JSON.stringify({ pid: 999999, createdAt: Date.now() - 120_000 }), "utf8");
  const past = new Date(Date.now() - 120_000);
  utimesSync(lockPath, past, past);

  let fetches = 0;
  try {
    await withEnvAndFetch(
      {
        NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
        NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
        NEXT_PHASE: "phase-production-build",
        NODE_ENV: "production",
        PUBLIC_QUIZZES_BUILD_CACHE_PATH: cachePath,
      },
      async () => {
        fetches += 1;
        return new Response(JSON.stringify([makeDetailRow(77, 6)]), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
      async () => {
        const slugs = await publicQuizzes.fetchPublicQuizSlugs();
        assert.equal(slugs.length, 1);
        assert.equal(fetches, 1);
        assert.equal(existsSync(lockPath), false, "stale lockfile must be removed after recovery");
      },
    );
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
});

test("[Phase1-DB] publicQuizzes modules stay strictly under 500 lines", () => {
  for (const relPath of [
    "src/lib/publicQuizzes.ts",
    "src/lib/publicQuizParser.ts",
    "src/lib/publicQuizBuildCache.ts",
  ]) {
    const fileUrl = new URL(relPath, root);
    assert.equal(existsSync(fileUrl), true, `expected modular file ${relPath} to exist`);
    const lines = readFileSync(fileUrl, "utf8").split("\n").length;
    assert.ok(lines < 500, `${relPath} has ${lines} lines; must stay under 500 lines`);
  }
});
