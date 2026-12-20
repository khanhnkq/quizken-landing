import type { PublicQuizDetail } from "./publicQuizParser.ts";

const BUILD_CACHE_TTL_MS = 5 * 60 * 1000;
const BUILD_CACHE_VERSION = 2;
const LOCK_STALE_MS = 60 * 1000;
const LOCK_POLL_MS = 50;
const LOCK_WAIT_TIMEOUT_MS = 65 * 1000;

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

function isLockStale(node: NodeBuildCacheModules, lockPath: string): boolean {
  try {
    const stat = node.fs.statSync(lockPath);
    if (Date.now() - stat.mtimeMs > LOCK_STALE_MS) {
      return true;
    }
    const raw = node.fs.readFileSync(lockPath, "utf8");
    const parsed = JSON.parse(raw) as { pid?: number; createdAt?: number };
    if (typeof parsed.createdAt === "number" && Date.now() - parsed.createdAt > LOCK_STALE_MS) {
      return true;
    }
    if (typeof parsed.pid === "number" && !isProcessAlive(parsed.pid)) {
      return true;
    }
    return false;
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code;
    return code !== "ENOENT";
  }
}

function tryAcquireLock(node: NodeBuildCacheModules, lockPath: string): boolean {
  try {
    node.fs.mkdirSync(node.path.dirname(lockPath), { recursive: true });
    const fd = node.fs.openSync(lockPath, "wx");
    try {
      node.fs.writeSync(
        fd,
        JSON.stringify({ pid: process.pid, createdAt: Date.now() }),
      );
    } finally {
      node.fs.closeSync(fd);
    }
    return true;
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code;
    if (code === "EEXIST") return false;
    return false;
  }
}

function releaseLock(node: NodeBuildCacheModules, lockPath: string): void {
  try {
    node.fs.unlinkSync(lockPath);
  } catch {
    // Ignore already-removed lockfile.
  }
}

export function clearStaleDiskCacheIfNeeded(): void {
  if (isProductionBuild()) return;
  const node = getNodeBuildCacheModules();
  if (!node) return;
  const { cachePath, isDefaultPath } = getBuildCachePath(node);
  if (!isDefaultPath) return;
  try {
    if (node.fs.existsSync(cachePath)) {
      node.fs.unlinkSync(cachePath);
    }
  } catch {
    // Ignore non-critical cleanup errors outside production builds.
  }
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
    try {
      if (node.fs.existsSync(tmpPath)) {
        node.fs.unlinkSync(tmpPath);
      }
    } catch {
      // Ignore cleanup failure for temp file.
    }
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

  while (Date.now() < deadline) {
    const cached = readBuildDiskCache(supabaseUrl);
    if (cached) return cached;

    if (tryAcquireLock(node, lockPath)) {
      try {
        const rechecked = readBuildDiskCache(supabaseUrl);
        if (rechecked) return rechecked;
        const details = await loader();
        writeBuildDiskCache(supabaseUrl, details);
        return details;
      } finally {
        releaseLock(node, lockPath);
      }
    }

    if (isLockStale(node, lockPath)) {
      releaseLock(node, lockPath);
      continue;
    }

    await sleep(LOCK_POLL_MS);
  }

  const finalCached = readBuildDiskCache(supabaseUrl);
  if (finalCached) return finalCached;
  const details = await loader();
  writeBuildDiskCache(supabaseUrl, details);
  return details;
}
