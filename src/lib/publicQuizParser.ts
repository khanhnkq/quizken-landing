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

export interface RawSupabaseQuizSummaryRow {
  id: string;
  title: string;
  description: string | null;
  category: string | null;
  difficulty: string | null;
  tags: string[] | null;
  question_count?: number | null;
  questions?: unknown;
  usage_count: number | null;
  attempts: number | null;
  created_at: string;
  updated_at: string | null;
}

export interface RawSupabaseQuizRow extends RawSupabaseQuizSummaryRow {
  questions: unknown;
}

export const MIN_PUBLIC_QUIZ_QUESTIONS = 5;
export const MAX_PREVIEW_QUESTIONS = 8;

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const PROHIBITED_CONTENT_PATTERNS: RegExp[] = [
  /\b(nhà\s*cái|cá\s*độ|cá\s*cược|tài\s*xỉu|nổ\s*hũ|xóc\s*đĩa|lô\s*đề|xổ\s*số\s*lô|kubet|sv388|w88|fb88|fun88|m88|188bet|bk8|789bet|f8bet|hi88|new88|jun88|shbet|go88|sunwin|rikvip|b52\s*club|hitclub|casino|betting|slot\s*game|bắn\s*cá\s*đổi\s*thưởng|game\s*bài\s*đổi\s*thưởng|vay\s*tiền\s*nhanh|tín\s*dụng\s*đen)\b/i,
  /\b(phim\s*sex|web\s*sex|ảnh\s*sex|xxx|jav\s*hd|xvideos|pornhub|xnxx|hentai|18\+|onlyfans|gái\s*gọi|massage\s*kích\s*dục|sugar\s*baby)\b/i,
  /\b(hack\s*tài\s*khoản|crack\s*phần\s*mềm|keylog|ddos\s*attack|mua\s*bán\s*ma\s*túy|cần\s*sa|thuốc\s*lắc|vũ\s*khí\s*nóng|lừa\s*đảo\s*chiếm\s*đoạt)\b/i,
  /\b(địt\s*mẹ|đụ\s*mẹ|vãi\s*lồn|cái\s*lồn|con\s*cặc|đầu\s*buồi)\b/i,
];

const RAW_URL_SPAM_RE = /\b(?:https?:\/\/|www\.)[^\s<>"]+/gi;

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

export function parseQuestionsArray(raw: unknown): PublicQuizQuestion[] {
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
              Boolean(s && typeof s === "object"),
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

function buildBaseSummary(
  row: RawSupabaseQuizSummaryRow,
  questionCount: number,
): PublicQuizSummary | null {
  if (!row.id || !row.title || !isValidUuid(row.id)) return null;
  if (questionCount < MIN_PUBLIC_QUIZ_QUESTIONS) return null;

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

  const cleanedDesc = sanitizePublicText(rawDescription);
  const updatedAt = row.updated_at || row.created_at;

  const safeTags = Array.isArray(row.tags)
    ? row.tags
        .filter(
          (t): t is string =>
            typeof t === "string" &&
            t.trim().length > 0 &&
            isSafePublicQuizContent(t),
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
    questionCount,
    usageCount: typeof row.usage_count === "number" ? row.usage_count : 0,
    attempts: typeof row.attempts === "number" ? row.attempts : 0,
    createdAt: row.created_at,
    updatedAt,
  };
}

function areQuestionsSafe(questions: PublicQuizQuestion[]): boolean {
  for (const q of questions) {
    const combinedQ = [
      q.question,
      q.explanation ?? "",
      ...q.options,
      ...(q.subItems?.map((s) => s.text) ?? []),
    ].join(" ");
    if (!isSafePublicQuizContent(combinedQ)) {
      return false;
    }
  }
  return true;
}

export function mapRowToDetail(row: RawSupabaseQuizRow): PublicQuizDetail | null {
  const questions = parseQuestionsArray(row.questions);
  if (questions.length < MIN_PUBLIC_QUIZ_QUESTIONS) return null;
  if (!areQuestionsSafe(questions)) return null;

  const summary = buildBaseSummary(row, questions.length);
  if (!summary) return null;

  return {
    ...summary,
    questions: questions.slice(0, MAX_PREVIEW_QUESTIONS),
  };
}

export function mapRowToSummary(
  row: RawSupabaseQuizSummaryRow,
): PublicQuizSummary | null {
  if (row.questions !== undefined) {
    const detail = mapRowToDetail(row as RawSupabaseQuizRow);
    return detail ? toSummary(detail) : null;
  }

  const count =
    typeof row.question_count === "number" && Number.isFinite(row.question_count)
      ? Math.trunc(row.question_count)
      : 0;
  return buildBaseSummary(row, count);
}

export function toSummary(detail: PublicQuizDetail): PublicQuizSummary {
  const { questions: _ignored, ...summary } = detail;
  void _ignored;
  return summary;
}
