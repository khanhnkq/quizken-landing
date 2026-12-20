import type { PublicQuizDetail } from "./publicQuizParser.ts";

const BUILD_CACHE_TTL_MS = 5 * 60 * 1000;
const BUILD_CACHE_VERSION = 2;
const LOCK_STALE_MS = 60 * 1000;
const LOCK_UNPARSEABLE_GRACE_MS = 2 * 1000;
const LOCK_POLL_MS = 50;
const LOCK_WAIT_TIMEOUT_MS = 65 * 1000;
const MAX_STALE_EVICT_FAILURES = 3;

type NodeBuildCacheModules = {
  fs: typeof import("node:fs");
  path: typeof import("node:path");
  crypto: typeof import("node:crypto");
};

interface BuildDiskCachePayload {
  version: number;
  createdAt: number;
  buildStamp: number | null;
  supabaseUrlHash: string;
  details: PublicQuizDetail[];
}

export interface LockOwnership {
  pid: number;
  token: string;
  createdAt: number;
  dev: number;
  ino: number;
}

export type LockAcquireResult =
  | { status: "acquired"; ownership: LockOwnership }
  | { status: "busy" }
  | { status: "unavailable" };

export interface ObservedLockIdentity {
  token: string | null;
  raw: string | null;
  dev: number;
  ino: number;
}

export type LockInspectResult =
  | { stale: false; exists: boolean }
  | { stale: true; exists: true; observed: ObservedLockIdentity };

export function isProductionBuild(): boolean {
  return (
    process.env.NEXT_PHASE === "phase-production-build" ||
    process.env.NODE_ENV === "production"
  );
}

function getNodeBuildCacheModules(): NodeBuildCacheModules | null {
  if (typeof window !== "undefined" || typeof process === "undefined") {
    return null;
  }
  const getBuiltin = (
    process as unknown as {
      getBuiltinModule?: (id: string) => unknown;
    }
  ).getBuiltinModule;
  if (typeof getBuiltin !== "function") return null;

  try {
    const fs = getBuiltin("node:fs") as typeof import("node:fs") | undefined;
    const path = getBuiltin("node:path") as typeof import("node:path") | undefined;
    const crypto = getBuiltin("node:crypto") as typeof import("node:crypto") | undefined;
    if (!fs || !path || !crypto) return null;
    return { fs, path, crypto };
  } catch {
    return null;
  }
}

function getBuildCachePath(node: NodeBuildCacheModules): {
  cachePath: string;
  isDefaultPath: boolean;
} {
  const customPath = process.env.PUBLIC_QUIZZES_BUILD_CACHE_PATH?.trim();
  if (customPath) {
    return { cachePath: customPath, isDefaultPath: false };
  }
  return {
    cachePath: node.path.join(
      process.cwd(),
      ".next",
      "cache",
      "public-quizzes-build-cache.json",
    ),
    isDefaultPath: true,
  };
}

function readCurrentBuildStamp(
  node: NodeBuildCacheModules,
  isDefaultPath: boolean,
): number | null {
  if (!isDefaultPath) return null;
  try {
    const manifestPath = node.path.join(
      process.cwd(),
      ".next",
      "server",
      "app-paths-manifest.json",
    );
    return Math.trunc(node.fs.statSync(manifestPath).mtimeMs);
  } catch {
    return null;
  }
}

function hashSupabaseUrl(node: NodeBuildCacheModules, url: string): string {
  return node.crypto.createHash("sha256").update(url).digest("hex");
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isProcessAlive(pid: number): boolean {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code;
    return code === "EPERM";
  }
}

function safeUnlink(node: NodeBuildCacheModules, filePath: string): boolean {
  try {
    node.fs.unlinkSync(filePath);
    return true;
  } catch {
    return false;
  }
}

function verifyLockIdentity(
  node: NodeBuildCacheModules,
  lockPath: string,
  expected: { token: string | null; raw?: string | null; dev: number; ino: number },
): boolean {
  try {
    const currentStat = node.fs.statSync(lockPath);
    if (currentStat.dev !== expected.dev || currentStat.ino !== expected.ino) {
      return false;
    }
    if (expected.token !== null) {
      const raw = node.fs.readFileSync(lockPath, "utf8");
      const parsed = JSON.parse(raw) as { token?: unknown };
      return parsed?.token === expected.token;
    }
    if (expected.raw !== undefined && expected.raw !== null) {
      const raw = node.fs.readFileSync(lockPath, "utf8");
      return raw === expected.raw;
    }
    return true;
  } catch {
    return false;
  }
}

export function inspectBuildCacheLock(lockPath: string): LockInspectResult {
  const node = getNodeBuildCacheModules();
  if (!node) return { stale: false, exists: false };

  let stat: import("node:fs").Stats;
  try {
    stat = node.fs.statSync(lockPath);
  } catch {
    return { stale: false, exists: false };
  }

  const now = Date.now();
  const ageMs = now - stat.mtimeMs;

  if (stat.isDirectory()) {
    if (ageMs >= LOCK_UNPARSEABLE_GRACE_MS) {
      return {
        stale: true,
        exists: true,
        observed: { token: null, raw: null, dev: stat.dev, ino: stat.ino },
      };
    }
    return { stale: false, exists: true };
  }

  let raw: string;
  try {
    raw = node.fs.readFileSync(lockPath, "utf8");
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") return { stale: false, exists: false };
    if (ageMs >= LOCK_UNPARSEABLE_GRACE_MS) {
      return {
        stale: true,
        exists: true,
        observed: { token: null, raw: null, dev: stat.dev, ino: stat.ino },
      };
    }
    return { stale: false, exists: true };
  }

  let parsed: { pid?: unknown; token?: unknown; createdAt?: unknown } | null = null;
  try {
    const candidate = JSON.parse(raw);
    if (candidate && typeof candidate === "object") {
      parsed = candidate as { pid?: unknown; token?: unknown; createdAt?: unknown };
    }
  } catch {
    parsed = null;
  }

  const hasValidPid = typeof parsed?.pid === "number" && Number.isInteger(parsed.pid);
  const hasValidCreatedAt =
    typeof parsed?.createdAt === "number" && Number.isFinite(parsed.createdAt);
  const token = typeof parsed?.token === "string" && parsed.token.length > 0 ? parsed.token : null;

  if (!parsed || (!hasValidPid && !hasValidCreatedAt)) {
    if (ageMs < LOCK_UNPARSEABLE_GRACE_MS) {
      return { stale: false, exists: true };
    }
    return {
      stale: true,
      exists: true,
      observed: { token: null, raw, dev: stat.dev, ino: stat.ino },
    };
  }

  if (
    ageMs > LOCK_STALE_MS ||
    (hasValidCreatedAt && now - (parsed.createdAt as number) > LOCK_STALE_MS) ||
    (hasValidPid && !isProcessAlive(parsed.pid as number))
  ) {
    return {
      stale: true,
      exists: true,
      observed: { token, raw, dev: stat.dev, ino: stat.ino },
    };
  }

  return { stale: false, exists: true };
}

export function tryAcquireBuildCacheLock(lockPath: string): LockAcquireResult {
  const node = getNodeBuildCacheModules();
  if (!node) return { status: "unavailable" };

  const token = node.crypto.randomUUID();
  const createdAt = Date.now();
  const tmpPath = `${lockPath}.tmp.${process.pid}.${token}`;

  try {
    node.fs.mkdirSync(node.path.dirname(lockPath), { recursive: true });
    node.fs.writeFileSync(
      tmpPath,
      JSON.stringify({ pid: process.pid, token, createdAt }),
      { encoding: "utf8", mode: 0o600 },
    );
  } catch {
    safeUnlink(node, tmpPath);
    return { status: "unavailable" };
  }

  try {
    node.fs.linkSync(tmpPath, lockPath);
    const stat = node.fs.statSync(tmpPath);
    return {
      status: "acquired",
      ownership: {
        pid: process.pid,
        token,
        createdAt,
        dev: stat.dev,
        ino: stat.ino,
      },
    };
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code;
    if (code === "EEXIST") return { status: "busy" };
    return { status: "unavailable" };
  } finally {
    safeUnlink(node, tmpPath);
  }
}

export function releaseBuildCacheLock(
  lockPath: string,
  ownership: LockOwnership,
): boolean {
  const node = getNodeBuildCacheModules();
  if (!node) return false;
  if (
    !verifyLockIdentity(node, lockPath, {
      token: ownership.token,
      dev: ownership.dev,
      ino: ownership.ino,
    })
  ) {
    return false;
  }
  return safeUnlink(node, lockPath);
}

export function evictStaleBuildCacheLock(
  lockPath: string,
  observed: ObservedLockIdentity,
): boolean {
  const node = getNodeBuildCacheModules();
  if (!node) return false;
  if (!verifyLockIdentity(node, lockPath, observed)) {
    return false;
  }
  return safeUnlink(node, lockPath);
}

export function clearStaleDiskCacheIfNeeded(): void {
  if (isProductionBuild()) return;
  const node = getNodeBuildCacheModules();
  if (!node) return;
  const { cachePath, isDefaultPath } = getBuildCachePath(node);
  if (!isDefaultPath) return;
  safeUnlink(node, cachePath);
}

export function readBuildDiskCache(supabaseUrl: string): PublicQuizDetail[] | null {
  if (!isProductionBuild()) return null;
  const node = getNodeBuildCacheModules();
  if (!node) return null;

  const { cachePath, isDefaultPath } = getBuildCachePath(node);
  try {
    if (!node.fs.existsSync(cachePath)) return null;
    const raw = node.fs.readFileSync(cachePath, "utf8");
    const payload = JSON.parse(raw) as Partial<BuildDiskCachePayload>;
    if (!payload || typeof payload !== "object") return null;
    if (payload.version !== BUILD_CACHE_VERSION) return null;
    if (typeof payload.createdAt !== "number" || !Number.isFinite(payload.createdAt)) {
      return null;
    }

    const now = Date.now();
    if (now - payload.createdAt > BUILD_CACHE_TTL_MS || payload.createdAt > now + 60_000) {
      return null;
    }

    const expectedHash = hashSupabaseUrl(node, supabaseUrl);
    if (payload.supabaseUrlHash !== expectedHash) return null;

    const currentStamp = readCurrentBuildStamp(node, isDefaultPath);
    if (currentStamp !== null && payload.buildStamp !== currentStamp) {
      return null;
    }

    if (!Array.isArray(payload.details)) return null;
    for (const item of payload.details) {
      if (!item || typeof item.id !== "string" || typeof item.slug !== "string") {
        return null;
      }
    }
    return payload.details;
  } catch {
    return null;
  }
}

export function writeBuildDiskCache(
  supabaseUrl: string,
  details: PublicQuizDetail[],
): void {
  if (!isProductionBuild()) return;
  const node = getNodeBuildCacheModules();
  if (!node) return;

  const { cachePath, isDefaultPath } = getBuildCachePath(node);
  const tmpPath = `${cachePath}.tmp.${process.pid}.${Date.now()}.${Math.random()
    .toString(36)
    .slice(2, 8)}`;

  try {
    node.fs.mkdirSync(node.path.dirname(cachePath), { recursive: true });
    const payload: BuildDiskCachePayload = {
      version: BUILD_CACHE_VERSION,
      createdAt: Date.now(),
      buildStamp: readCurrentBuildStamp(node, isDefaultPath),
      supabaseUrlHash: hashSupabaseUrl(node, supabaseUrl),
      details,
    };
    node.fs.writeFileSync(tmpPath, JSON.stringify(payload), "utf8");
    node.fs.renameSync(tmpPath, cachePath);
  } catch {
    safeUnlink(node, tmpPath);
  }
}

export async function withBuildCacheLock(
  supabaseUrl: string,
  loader: () => Promise<PublicQuizDetail[]>,
): Promise<PublicQuizDetail[]> {
  if (!isProductionBuild()) {
    return loader();
  }
  const node = getNodeBuildCacheModules();
  if (!node) {
    return loader();
  }

  const { cachePath } = getBuildCachePath(node);
  const lockPath = `${cachePath}.lock`;
  const deadline = Date.now() + LOCK_WAIT_TIMEOUT_MS;
  let consecutiveEvictFailures = 0;

  while (Date.now() < deadline) {
    const cached = readBuildDiskCache(supabaseUrl);
    if (cached) return cached;

    const acquired = tryAcquireBuildCacheLock(lockPath);
    if (acquired.status === "unavailable") {
      const details = await loader();
      writeBuildDiskCache(supabaseUrl, details);
      return details;
    }

    if (acquired.status === "acquired") {
      try {
        const rechecked = readBuildDiskCache(supabaseUrl);
        if (rechecked) return rechecked;
        const details = await loader();
        writeBuildDiskCache(supabaseUrl, details);
        return details;
      } finally {
        releaseBuildCacheLock(lockPath, acquired.ownership);
      }
    }

    const inspected = inspectBuildCacheLock(lockPath);
    if (inspected.stale) {
      const evicted = evictStaleBuildCacheLock(lockPath, inspected.observed);
      if (evicted) {
        consecutiveEvictFailures = 0;
        await sleep(10);
        continue;
      }
      const recheck = inspectBuildCacheLock(lockPath);
      if (recheck.stale) {
        consecutiveEvictFailures += 1;
        await sleep(LOCK_POLL_MS * consecutiveEvictFailures);
        if (consecutiveEvictFailures >= MAX_STALE_EVICT_FAILURES) {
          break;
        }
        continue;
      }
    }

    consecutiveEvictFailures = 0;
    await sleep(LOCK_POLL_MS);
  }

  const finalCached = readBuildDiskCache(supabaseUrl);
  if (finalCached) return finalCached;
  const details = await loader();
  writeBuildDiskCache(supabaseUrl, details);
  return details;
}
