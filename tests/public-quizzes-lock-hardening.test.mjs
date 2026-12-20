import assert from "node:assert/strict";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  utimesSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import * as buildCache from "../src/lib/publicQuizBuildCache.ts";

function withEnv(overrides, fn) {
  const saved = {};
  const keys = [
    "NEXT_PHASE",
    "NODE_ENV",
    "PUBLIC_QUIZZES_BUILD_CACHE_PATH",
  ];
  for (const key of keys) {
    saved[key] = process.env[key];
    if (key in overrides) {
      if (overrides[key] === undefined) delete process.env[key];
      else process.env[key] = overrides[key];
    }
  }
  return Promise.resolve()
    .then(fn)
    .finally(() => {
      for (const key of keys) {
        if (saved[key] === undefined) delete process.env[key];
        else process.env[key] = saved[key];
      }
    });
}

test("[P1-1a] newly created empty/partial lockfile within grace period is NOT treated as stale", () => {
  const tempDir = mkdtempSync(path.join(os.tmpdir(), "quizken-lock-grace-"));
  const lockPath = path.join(tempDir, "cache.json.lock");
  try {
    writeFileSync(lockPath, "", "utf8");
    const status = buildCache.inspectBuildCacheLock(lockPath);
    assert.equal(
      status.stale,
      false,
      "fresh 0-byte lockfile within grace period must not be treated as stale",
    );

    // Once mtime is older than the 2s grace period, an unparseable lockfile IS stale
    const oldDate = new Date(Date.now() - 5_000);
    utimesSync(lockPath, oldDate, oldDate);
    const expiredStatus = buildCache.inspectBuildCacheLock(lockPath);
    assert.equal(
      expiredStatus.stale,
      true,
      "unparseable lockfile older than grace period must be treated as stale",
    );
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
});

test("[P1-1b] releaseBuildCacheLock verifies token ownership and does NOT unlink another owner's lock", () => {
  const tempDir = mkdtempSync(path.join(os.tmpdir(), "quizken-lock-owner-"));
  const lockPath = path.join(tempDir, "cache.json.lock");
  try {
    const acquired = buildCache.tryAcquireBuildCacheLock(lockPath);
    assert.equal(acquired.status, "acquired");
    assert.ok(acquired.ownership?.token, "acquired lock must include a unique token");

    // Simulate another worker replacing lockPath with a different token
    rmSync(lockPath, { force: true });
    const foreignPayload = JSON.stringify({
      pid: process.pid,
      token: "foreign-worker-token-999",
      createdAt: Date.now(),
    });
    writeFileSync(lockPath, foreignPayload, "utf8");

    const released = buildCache.releaseBuildCacheLock(lockPath, acquired.ownership);
    assert.equal(released, false, "must refuse to release lock owned by another token");
    assert.equal(existsSync(lockPath), true, "foreign worker lockfile must remain intact");
    assert.equal(JSON.parse(readFileSync(lockPath, "utf8")).token, "foreign-worker-token-999");
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
});

test("[P1-1c] evictStaleBuildCacheLock refuses to unlink a lock replaced by a fresh live token", () => {
  const tempDir = mkdtempSync(path.join(os.tmpdir(), "quizken-lock-evict-"));
  const lockPath = path.join(tempDir, "cache.json.lock");
  try {
    writeFileSync(
      lockPath,
      JSON.stringify({ pid: 99999999, token: "dead-worker-token", createdAt: Date.now() - 120_000 }),
      "utf8",
    );
    const inspected = buildCache.inspectBuildCacheLock(lockPath);
    assert.equal(inspected.stale, true, "dead worker lock should be detected as stale");

    // Race: another worker evicts the dead lock and acquires a fresh live lock before we unlink
    rmSync(lockPath, { force: true });
    writeFileSync(
      lockPath,
      JSON.stringify({ pid: process.pid, token: "fresh-live-token", createdAt: Date.now() }),
      "utf8",
    );

    const evicted = buildCache.evictStaleBuildCacheLock(lockPath, inspected.observed);
    assert.equal(evicted, false, "stale eviction must not unlink a freshly replaced live lock");
    assert.equal(existsSync(lockPath), true, "fresh live lockfile must remain intact");
    assert.equal(JSON.parse(readFileSync(lockPath, "utf8")).token, "fresh-live-token");
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
});

test("[P1-1d] tryAcquireBuildCacheLock atomically links lockfile with full JSON payload (no openSync wx window)", () => {
  const source = readFileSync(
    new URL("../src/lib/publicQuizBuildCache.ts", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(
    source,
    /openSync\s*\([^)]*["']wx["']/,
    "must not use openSync(..., 'wx') followed by writeSync which leaves a 0-byte race window",
  );
  assert.match(source, /linkSync\s*\(/, "must atomically publish lockfile via linkSync");
});

test("[P2-1a] non-EEXIST FS error returns unavailable and immediately falls back to loader without 65s stall", async () => {
  const tempDir = mkdtempSync(path.join(os.tmpdir(), "quizken-lock-enotdir-"));
  // Create a regular file where the cache parent directory would be -> mkdirSync/linkSync fails with ENOTDIR/EEXIST
  const blockerFile = path.join(tempDir, "not-a-directory");
  writeFileSync(blockerFile, "blocker", "utf8");
  const impossibleCachePath = path.join(blockerFile, "sub", "cache.json");

  try {
    const acquired = buildCache.tryAcquireBuildCacheLock(`${impossibleCachePath}.lock`);
    assert.equal(
      acquired.status,
      "unavailable",
      "non-EEXIST filesystem failure must report status='unavailable'",
    );

    let loaderCalls = 0;
    const started = Date.now();
    await withEnv(
      {
        NEXT_PHASE: "phase-production-build",
        NODE_ENV: "production",
        PUBLIC_QUIZZES_BUILD_CACHE_PATH: impossibleCachePath,
      },
      async () => {
        const result = await buildCache.withBuildCacheLock(
          "https://example.supabase.co",
          async () => {
            loaderCalls += 1;
            return [];
          },
        );
        assert.deepEqual(result, []);
      },
    );
    const elapsedMs = Date.now() - started;
    assert.equal(loaderCalls, 1, "loader must run immediately when lock path is unavailable");
    assert.ok(
      elapsedMs < 1_000,
      `expected immediate fallback (<1000ms), got ${elapsedMs}ms`,
    );
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
});

test("[P2-1b] unremovable stale lock (EISDIR/EPERM) backs off and falls back to loader without CPU busy-spin", async () => {
  const tempDir = mkdtempSync(path.join(os.tmpdir(), "quizken-lock-eisdir-"));
  const cachePath = path.join(tempDir, "cache.json");
  const lockDirPath = `${cachePath}.lock`;
  // A directory at lockPath triggers EEXIST on linkSync and EISDIR/EPERM on readFileSync/unlinkSync
  mkdirSync(lockDirPath);
  const oldDate = new Date(Date.now() - 120_000);
  utimesSync(lockDirPath, oldDate, oldDate);

  try {
    let loaderCalls = 0;
    const started = Date.now();
    await withEnv(
      {
        NEXT_PHASE: "phase-production-build",
        NODE_ENV: "production",
        PUBLIC_QUIZZES_BUILD_CACHE_PATH: cachePath,
      },
      async () => {
        const result = await buildCache.withBuildCacheLock(
          "https://example.supabase.co",
          async () => {
            loaderCalls += 1;
            return [];
          },
        );
        assert.deepEqual(result, []);
      },
    );
    const elapsedMs = Date.now() - started;
    assert.equal(loaderCalls, 1, "must fall back to loader when stale lock cannot be unlinked");
    assert.ok(
      elapsedMs < 2_000,
      `expected bounded backoff fallback (<2000ms), got ${elapsedMs}ms`,
    );
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
});
