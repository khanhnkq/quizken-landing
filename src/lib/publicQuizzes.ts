export type PublicQuestionType = "mcq" | "true_false_group" | "short_answer";

export interface PublicTrueFalseSubItem {
  id?: string;
  label?: string;
  text: string;
  isCorrect: boolean;
  explanation?: string;
}

export interface PublicQuizQuestion {
  id: string;
  question: string;
  questionType: PublicQuestionType;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  subItems?: PublicTrueFalseSubItem[];
  acceptedAnswers?: string[];
  answerUnit?: string;
}

export interface PublicQuizSummary {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  tags: string[];
  questionCount: number;
  usageCount: number;
  attempts: number;
  createdAt: string;
  updatedAt: string;
}

export interface PublicQuizDetail extends PublicQuizSummary {
  questions: PublicQuizQuestion[];
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const PUBLIC_QUIZ_PAGE_SIZE = 200;
const MAX_PUBLIC_QUIZ_PAGES = 50;
const SUPABASE_FETCH_MAX_ATTEMPTS = 3;
const SUPABASE_FETCH_TIMEOUT_MS = 15000;
const SUPABASE_RETRY_BASE_MS = 150;
const BUILD_CACHE_TTL_MS = 5 * 60 * 1000;
const BUILD_CACHE_VERSION = 1;

export function isValidUuid(value: string): boolean {
  return UUID_REGEX.test(value.trim());
}

export function slugifyVietnamese(input: string): string {
  const normalized = input
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72)
    .replace(/-+$/g, "");

  return normalized || "de-thi";
}

export function buildQuizSlug(title: string, id: string): string {
  const trimmedId = id.trim().toLowerCase();
  if (!isValidUuid(trimmedId)) {
    throw new Error(`Invalid quiz UUID for slug generation: "${id}"`);
  }
  return `${slugifyVietnamese(title)}--${trimmedId}`;
}

export function extractQuizIdFromSlug(slug: string): string | null {
  if (!slug) return null;
  let decoded: string;
  try {
    decoded = decodeURIComponent(slug).trim();
  } catch {
    return null;
  }
  const sepIndex = decoded.lastIndexOf("--");
  const candidate = (sepIndex !== -1 ? decoded.slice(sepIndex + 2) : decoded).trim();

  if (isValidUuid(candidate)) {
    return candidate.toLowerCase();
  }
  return null;
}

let warnedOfflineFallback = false;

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

function parseQuestionsArray(raw: unknown): PublicQuizQuestion[] {
  let list: unknown = raw;
  if (typeof raw === "string") {
    try {
      list = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(list)) return [];

  const parsed: PublicQuizQuestion[] = [];
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    if (!item || typeof item !== "object") continue;
    const obj = item as Record<string, unknown>;
    const qText =
      typeof obj.question === "string" && obj.question.trim()
        ? obj.question.trim()
        : "";
    if (!qText) continue;

    const rawType = obj.questionType;
    const questionType: PublicQuestionType =
      rawType === "true_false_group" || rawType === "short_answer"
        ? rawType
        : "mcq";

    const options = Array.isArray(obj.options)
      ? obj.options.filter((o): o is string => typeof o === "string")
      : [];

    const correctAnswer =
      typeof obj.correctAnswer === "number" && Number.isFinite(obj.correctAnswer)
        ? obj.correctAnswer
        : 0;

    const subItems = Array.isArray(obj.subItems)
      ? obj.subItems
          .filter(
            (s): s is Record<string, unknown> =>
              Boolean(s && typeof s === "object")
          )
          .map((s, sIdx) => ({
            id: typeof s.id === "string" ? s.id : `sub-${i}-${sIdx}`,
            label:
              typeof s.label === "string"
                ? s.label
                : String.fromCharCode(97 + sIdx),
            text: typeof s.text === "string" ? s.text : "",
            isCorrect: Boolean(s.isCorrect),
            explanation:
              typeof s.explanation === "string" ? s.explanation : undefined,
          }))
          .filter((s) => s.text.trim().length > 0)
      : undefined;

    const acceptedAnswers = Array.isArray(obj.acceptedAnswers)
      ? obj.acceptedAnswers.filter((a): a is string => typeof a === "string")
      : undefined;

    if (questionType === "mcq" && options.length < 2) {
      continue;
    }

    parsed.push({
      id: typeof obj.id === "string" && obj.id ? obj.id : `q-${i + 1}`,
      question: qText,
      questionType,
      options,
      correctAnswer,
      explanation:
        typeof obj.explanation === "string" && obj.explanation.trim()
          ? obj.explanation.trim()
          : undefined,
      subItems,
      acceptedAnswers,
      answerUnit:
        typeof obj.answerUnit === "string" && obj.answerUnit.trim()
          ? obj.answerUnit.trim()
          : undefined,
    });
  }

  return parsed;
}

interface RawSupabaseQuizRow {
  id: string;
  title: string;
  description: string | null;
  category: string | null;
  difficulty: string | null;
  tags: string[] | null;
  questions: unknown;
  usage_count: number | null;
  attempts: number | null;
  created_at: string;
  updated_at: string | null;
}

const PROHIBITED_CONTENT_PATTERNS: RegExp[] = [
  // Gambling, betting, illegal finance
  /\b(nhà\s*cái|cá\s*độ|cá\s*cược|tài\s*xỉu|nổ\s*hũ|xóc\s*đĩa|lô\s*đề|xổ\s*số\s*lô|kubet|sv388|w88|fb88|fun88|m88|188bet|bk8|789bet|f8bet|hi88|new88|jun88|shbet|go88|sunwin|rikvip|b52\s*club|hitclub|casino|betting|slot\s*game|bắn\s*cá\s*đổi\s*thưởng|game\s*bài\s*đổi\s*thưởng|vay\s*tiền\s*nhanh|tín\s*dụng\s*đen)\b/i,
  // Adult / 18+ / NSFW
  /\b(phim\s*sex|web\s*sex|ảnh\s*sex|xxx|jav\s*hd|xvideos|pornhub|xnxx|hentai|18\+|onlyfans|gái\s*gọi|massage\s*kích\s*dục|sugar\s*baby)\b/i,
  // Illegal hacking, cracking, phishing, drugs, weapons
  /\b(hack\s*tài\s*khoản|crack\s*phần\s*mềm|keylog|ddos\s*attack|mua\s*bán\s*ma\s*túy|cần\s*sa|thuốc\s*lắc|vũ\s*khí\s*nóng|lừa\s*đảo\s*chiếm\s*đoạt)\b/i,
  // Severe profanity
  /\b(địt\s*mẹ|đụ\s*mẹ|vãi\s*lồn|cái\s*lồn|con\s*cặc|đầu\s*buồi)\b/i,
];

const RAW_URL_SPAM_RE = /\b(?:https?:\/\/|www\.)[^\s<>"]+/gi;

export function isSafePublicQuizContent(text: string): boolean {
  if (!text) return true;
  const normalized = text.normalize("NFC");
  for (const pattern of PROHIBITED_CONTENT_PATTERNS) {
    if (pattern.test(normalized)) {
      return false;
    }
  }
  return true;
}

export function sanitizePublicText(text: string): string {
  return text.replace(RAW_URL_SPAM_RE, "").replace(/\s{2,}/g, " ").trim();
}

function mapRowToDetail(row: RawSupabaseQuizRow): PublicQuizDetail | null {
  if (!row.id || !row.title || !isValidUuid(row.id)) return null;

  const normalizedId = row.id.trim().toLowerCase();
  const rawTitle = row.title.trim();
  const rawDescription = row.description?.trim() || "";
  if (
    !isSafePublicQuizContent(rawTitle) ||
    !isSafePublicQuizContent(rawDescription)
  ) {
    return null;
  }

  const title = sanitizePublicText(rawTitle);
  if (title.length < 3) return null;

  const questions = parseQuestionsArray(row.questions);
  if (questions.length < 5) return null;

  for (const q of questions) {
    const combinedQ = [
      q.question,
      q.explanation ?? "",
      ...q.options,
      ...(q.subItems?.map((s) => s.text) ?? []),
    ].join(" ");
    if (!isSafePublicQuizContent(combinedQ)) {
      return null;
    }
  }

  const cleanedDesc = sanitizePublicText(rawDescription);
  const updatedAt = row.updated_at || row.created_at;

  const safeTags = Array.isArray(row.tags)
    ? row.tags
        .filter(
          (t): t is string =>
            typeof t === "string" &&
            t.trim().length > 0 &&
            isSafePublicQuizContent(t)
        )
        .map((t) => sanitizePublicText(t))
        .filter((t) => t.length > 0)
    : [];

  return {
    id: normalizedId,
    slug: buildQuizSlug(title, normalizedId),
    title,
    description:
      cleanedDesc ||
      `Bộ đề thi trắc nghiệm "${title}" do cộng đồng QuizKen biên soạn và chia sẻ công khai, hỗ trợ ôn tập và thi thử trực tuyến miễn phí.`,
    category: row.category?.trim() || "general",
    difficulty: row.difficulty?.trim() || "medium",
    tags: safeTags,
    questionCount: questions.length,
    usageCount: typeof row.usage_count === "number" ? row.usage_count : 0,
    attempts: typeof row.attempts === "number" ? row.attempts : 0,
    createdAt: row.created_at,
    updatedAt,
    questions,
  };
}

const SELECT_COLUMNS =
  "id,title,description,category,difficulty,tags,questions,usage_count,attempts,created_at,updated_at";

let allDetailsPromise: Promise<PublicQuizDetail[] | null> | null = null;
let allDetailsById: Map<string, PublicQuizDetail> | null = null;
const byIdCache = new Map<string, Promise<PublicQuizDetail | null>>();

export function resetPublicQuizzesCache(): void {
  allDetailsPromise = null;
  allDetailsById = null;
  byIdCache.clear();
  warnedOfflineFallback = false;
}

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

function clearStaleDiskCacheIfNeeded(): void {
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

function readBuildDiskCache(supabaseUrl: string): PublicQuizDetail[] | null {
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

function writeBuildDiskCache(supabaseUrl: string, details: PublicQuizDetail[]): void {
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
      const isInvalidUrl = message.includes("Failed to parse URL") || message.includes("Invalid URL");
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

async function fetchAllPublicQuizDetails(): Promise<PublicQuizDetail[] | null> {
  if (allDetailsPromise) {
    return allDetailsPromise;
  }

  const config = getSupabaseConfig();
  if (!config) return null;

  clearStaleDiskCacheIfNeeded();

  const cachedFromDisk = readBuildDiskCache(config.url);
  if (cachedFromDisk) {
    const byId = new Map<string, PublicQuizDetail>();
    for (const detail of cachedFromDisk) {
      byId.set(detail.id, detail);
    }
    allDetailsById = byId;
    allDetailsPromise = Promise.resolve(cachedFromDisk);
    return cachedFromDisk;
  }

  const pending = (async () => {
    const details: PublicQuizDetail[] = [];
    const byId = new Map<string, PublicQuizDetail>();

    for (let page = 0; page < MAX_PUBLIC_QUIZ_PAGES; page++) {
      const offset = page * PUBLIC_QUIZ_PAGE_SIZE;
      const query =
        `quizzes?select=${SELECT_COLUMNS}` +
        `&is_public=eq.true` +
        `&status=eq.completed` +
        `&order=updated_at.desc.nullslast,created_at.desc,id.asc` +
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

    allDetailsById = byId;
    writeBuildDiskCache(config.url, details);
    return details;
  })();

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

function toSummary(detail: PublicQuizDetail): PublicQuizSummary {
  const { questions: _ignored, ...summary } = detail;
  void _ignored;
  return summary;
}

export async function fetchPublicQuizzes(
  limit: number = 60,
): Promise<PublicQuizSummary[]> {
  const safeLimit = Math.min(Math.max(limit, 1), 1000);
  const allDetails = await fetchAllPublicQuizDetails();
  if (!allDetails) return [];
  return allDetails.slice(0, safeLimit).map(toSummary);
}

function isProductionBuild(): boolean {
  return (
    process.env.NEXT_PHASE === "phase-production-build" ||
    process.env.NODE_ENV === "production"
  );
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
    `quizzes?select=${SELECT_COLUMNS}` +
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
    `quizzes?select=${SELECT_COLUMNS}` +
    `&is_public=eq.true` +
    `&status=eq.completed` +
    `&order=updated_at.desc.nullslast,created_at.desc` +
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
    for (const row of rows as RawSupabaseQuizRow[]) {
      const detail = mapRowToDetail(row);
      if (detail) summaries.push(toSummary(detail));
    }
    return summaries;
  } catch {
    return null;
  }
}
