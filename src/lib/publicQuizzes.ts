import {
  clearStaleDiskCacheIfNeeded,
  isProductionBuild,
  readBuildDiskCache,
  withBuildCacheLock,
} from "./publicQuizBuildCache.ts";
import {
  extractQuizIdFromSlug,
  mapRowToDetail,
  mapRowToSummary,
  toSummary,
  type PublicQuizDetail,
  type PublicQuizSummary,
  type RawSupabaseQuizRow,
  type RawSupabaseQuizSummaryRow,
} from "./publicQuizParser.ts";

export {
  buildQuizSlug,
  extractQuizIdFromSlug,
  isSafePublicQuizContent,
  isValidUuid,
  sanitizePublicText,
  slugifyVietnamese,
  type PublicQuestionType,
  type PublicQuizDetail,
  type PublicQuizQuestion,
  type PublicQuizSummary,
  type PublicTrueFalseSubItem,
} from "./publicQuizParser.ts";

const PUBLIC_QUIZ_PAGE_SIZE = 100;
const MAX_PUBLIC_QUIZ_PAGES = 100;
const SUPABASE_FETCH_MAX_ATTEMPTS = 3;
const SUPABASE_FETCH_TIMEOUT_MS = 15000;
const SUPABASE_RETRY_BASE_MS = 150;

const PUBLIC_QUIZ_ORDER = "updated_at.desc.nullslast,created_at.desc,id.asc";
const SUMMARY_SELECT_COLUMNS =
  "id,title,description,category,difficulty,tags,question_count,usage_count,attempts,created_at,updated_at";
const DETAIL_SELECT_COLUMNS =
  "id,title,description,category,difficulty,tags,questions,usage_count,attempts,created_at,updated_at";

let warnedOfflineFallback = false;
let allDetailsPromise: Promise<PublicQuizDetail[] | null> | null = null;
let allDetailsById: Map<string, PublicQuizDetail> | null = null;
const byIdCache = new Map<string, Promise<PublicQuizDetail | null>>();

export function resetPublicQuizzesCache(): void {
  allDetailsPromise = null;
  allDetailsById = null;
  byIdCache.clear();
  warnedOfflineFallback = false;
}

function isSupabaseRequired(): boolean {
  const flag = process.env.REQUIRE_SUPABASE_STATIC_EXPORT?.trim().toLowerCase();
  return flag === "1" || flag === "true";
}

function getSupabaseConfig(options?: { allowMissing?: boolean }): {
  url: string;
  anonKey: string;
} | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "").trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) {
    if (!options?.allowMissing && isSupabaseRequired()) {
      throw new Error(
        "REQUIRE_SUPABASE_STATIC_EXPORT is enabled, but NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY is missing.",
      );
    }
    if (!options?.allowMissing && !warnedOfflineFallback) {
      warnedOfflineFallback = true;
      console.warn(
        "[publicQuizzes] Supabase env vars are absent; using empty offline fallback for /kho-de static export.",
      );
    }
    return null;
  }
  return { url, anonKey };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRetryableHttpStatus(status: number): boolean {
  return status === 408 || status === 429 || status >= 500;
}

async function supabaseRestFetchStrict<T>(
  config: { url: string; anonKey: string },
  pathAndQuery: string,
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= SUPABASE_FETCH_MAX_ATTEMPTS; attempt++) {
    let res: Response;
    try {
      res = await fetch(`${config.url}/rest/v1/${pathAndQuery}`, {
        headers: {
          apikey: config.anonKey,
          Authorization: `Bearer ${config.anonKey}`,
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(SUPABASE_FETCH_TIMEOUT_MS),
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      lastError = new Error(`Supabase public quiz fetch failed: ${message}`);
      const isInvalidUrl =
        message.includes("Failed to parse URL") || message.includes("Invalid URL");
      if (isInvalidUrl || attempt === SUPABASE_FETCH_MAX_ATTEMPTS) {
        throw lastError;
      }
      const delayMs =
        SUPABASE_RETRY_BASE_MS * 2 ** (attempt - 1) + Math.floor(Math.random() * 100);
      await sleep(delayMs);
      continue;
    }

    if (!res.ok) {
      lastError = new Error(
        `Supabase public quiz fetch returned HTTP ${res.status} ${res.statusText}`.trim(),
      );
      if (!isRetryableHttpStatus(res.status) || attempt === SUPABASE_FETCH_MAX_ATTEMPTS) {
        throw lastError;
      }
      const delayMs =
        SUPABASE_RETRY_BASE_MS * 2 ** (attempt - 1) + Math.floor(Math.random() * 100);
      await sleep(delayMs);
      continue;
    }

    let data: unknown;
    try {
      data = await res.json();
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`Supabase public quiz JSON parse failed: ${message}`);
    }

    return data as T;
  }

  throw lastError ?? new Error("Supabase public quiz fetch failed.");
}

function indexDetailsById(details: PublicQuizDetail[]): Map<string, PublicQuizDetail> {
  const byId = new Map<string, PublicQuizDetail>();
  for (const detail of details) {
    byId.set(detail.id, detail);
  }
  return byId;
}

async function fetchAllPublicQuizDetails(): Promise<PublicQuizDetail[] | null> {
  if (allDetailsPromise) {
    return allDetailsPromise;
  }

  const config = getSupabaseConfig();
  if (!config) return null;

  clearStaleDiskCacheIfNeeded();

  const cachedFromDisk = readBuildDiskCache(config.url);
  if (cachedFromDisk) {
    allDetailsById = indexDetailsById(cachedFromDisk);
    allDetailsPromise = Promise.resolve(cachedFromDisk);
    return cachedFromDisk;
  }

  const pending = withBuildCacheLock(config.url, async () => {
    const details: PublicQuizDetail[] = [];
    const byId = new Map<string, PublicQuizDetail>();

    for (let page = 0; page < MAX_PUBLIC_QUIZ_PAGES; page++) {
      const offset = page * PUBLIC_QUIZ_PAGE_SIZE;
      const query =
        `quizzes?select=${DETAIL_SELECT_COLUMNS}` +
        `&is_public=eq.true` +
        `&status=eq.completed` +
        `&order=${PUBLIC_QUIZ_ORDER}` +
        `&limit=${PUBLIC_QUIZ_PAGE_SIZE}` +
        `&offset=${offset}`;

      const rows = await supabaseRestFetchStrict<RawSupabaseQuizRow[]>(config, query);
      if (!Array.isArray(rows)) {
        throw new Error("Supabase public quiz response was not an array.");
      }

      for (const row of rows) {
        const detail = mapRowToDetail(row);
        if (!detail || byId.has(detail.id)) continue;
        byId.set(detail.id, detail);
        details.push(detail);
      }

      if (rows.length < PUBLIC_QUIZ_PAGE_SIZE) {
        break;
      }
    }

    return details;
  }).then((details) => {
    allDetailsById = indexDetailsById(details);
    return details;
  });

  allDetailsPromise = pending;
  try {
    return await pending;
  } catch (error) {
    if (allDetailsPromise === pending) {
      allDetailsPromise = null;
      allDetailsById = null;
    }
    throw error;
  }
}

export async function fetchPublicQuizzes(
  limit: number = 60,
): Promise<PublicQuizSummary[]> {
  const safeLimit = Math.min(Math.max(limit, 1), 1000);
  if (allDetailsPromise || isProductionBuild()) {
    const allDetails = await fetchAllPublicQuizDetails();
    if (!allDetails) return [];
    return allDetails.slice(0, safeLimit).map(toSummary);
  }

  const config = getSupabaseConfig();
  if (!config) return [];

  const query =
    `quizzes?select=${SUMMARY_SELECT_COLUMNS}` +
    `&is_public=eq.true` +
    `&status=eq.completed` +
    `&question_count=gte.5` +
    `&order=${PUBLIC_QUIZ_ORDER}` +
    `&limit=${safeLimit}`;

  const rows = await supabaseRestFetchStrict<RawSupabaseQuizSummaryRow[]>(config, query);
  if (!Array.isArray(rows)) {
    throw new Error("Supabase public quiz summary response was not an array.");
  }

  const summaries: PublicQuizSummary[] = [];
  for (const row of rows) {
    const summary = mapRowToSummary(row);
    if (summary) summaries.push(summary);
  }
  return summaries;
}

export async function fetchPublicQuizBySlug(
  slug: string,
): Promise<PublicQuizDetail | null> {
  const id = extractQuizIdFromSlug(slug);
  if (!id) return null;

  if (allDetailsPromise || isProductionBuild()) {
    const allDetails = await fetchAllPublicQuizDetails();
    if (!allDetails) return null;
    return allDetailsById?.get(id) ?? null;
  }

  const cached = byIdCache.get(id);
  if (cached) {
    return cached;
  }

  const config = getSupabaseConfig();
  if (!config) return null;

  const query =
    `quizzes?select=${DETAIL_SELECT_COLUMNS}` +
    `&id=eq.${encodeURIComponent(id)}` +
    `&is_public=eq.true` +
    `&status=eq.completed` +
    `&limit=1`;

  const pending = (async () => {
    const rows = await supabaseRestFetchStrict<RawSupabaseQuizRow[]>(config, query);
    if (!Array.isArray(rows) || rows.length === 0) return null;
    return mapRowToDetail(rows[0]);
  })();

  byIdCache.set(id, pending);
  try {
    return await pending;
  } catch (error) {
    if (byIdCache.get(id) === pending) {
      byIdCache.delete(id);
    }
    throw error;
  }
}

export async function fetchPublicQuizSlugs(): Promise<
  { slug: string; updatedAt: string }[]
> {
  const allDetails = await fetchAllPublicQuizDetails();
  if (!allDetails) return [];
  return allDetails.map((q) => ({
    slug: q.slug,
    updatedAt: q.updatedAt,
  }));
}

export async function fetchPublicQuizzesClient(
  limit: number = 60,
  signal?: AbortSignal,
): Promise<PublicQuizSummary[] | null> {
  const config = getSupabaseConfig({ allowMissing: true });
  if (!config) return null;

  const safeLimit = Math.min(Math.max(limit, 1), 120);
  const query =
    `quizzes?select=${SUMMARY_SELECT_COLUMNS}` +
    `&is_public=eq.true` +
    `&status=eq.completed` +
    `&question_count=gte.5` +
    `&order=${PUBLIC_QUIZ_ORDER}` +
    `&limit=${safeLimit}`;

  try {
    const res = await fetch(`${config.url}/rest/v1/${query}`, {
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${config.anonKey}`,
        Accept: "application/json",
      },
      signal: signal ?? AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const rows = (await res.json()) as unknown;
    if (!Array.isArray(rows)) return null;

    const summaries: PublicQuizSummary[] = [];
    for (const row of rows as RawSupabaseQuizSummaryRow[]) {
      const summary = mapRowToSummary(row);
      if (summary) summaries.push(summary);
    }
    return summaries;
  } catch {
    return null;
  }
}
