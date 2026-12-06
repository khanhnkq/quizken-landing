import { SITE } from "@/lib/site";
export {
  dismissDocCleanerPopupFor24h,
  dismissMobileBarForSession,
  dismissPromoPopupFor24h,
  dismissReferralBarFor7d,
  getLandingPromoSlot,
  isDocCleanerPriorityPath,
  isDocCleanerSuppressedPath,
  recordLandingPromoSlot,
  selectLandingPromoSlot,
  setGlobalConversionPopupOpen,
  useIsDesktopViewport,
  useIsDocCleanerPopupDismissed,
  useIsGlobalConversionPopupOpen,
  useIsMobileBarDismissed,
  useIsPromoPopupDismissed,
  useIsReferralBarDismissed,
  useLandingPromoSlot,
  type LandingPromoSlot,
} from "@/lib/conversionState";

export const DOCCLEANER_CHROME_STORE_URL =
  "https://chromewebstore.google.com/detail/doccleaner-better-studocu/fnhdoegoihnkgggnaiemommemdejhbkb?hl=vi";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type ConversionPlacement =
  | "global_exit_popup"
  | "mobile_floating_bar"
  | "blog_sticky_sidebar"
  | "blog_inline_cta"
  | "tool_action_toast"
  | "pseo_quiz_result"
  | "home_hero"
  | "navbar_cta"
  | "home_final_cta"
  | "home_english_hub"
  | "footer_cta"
  | "tool_page_cta"
  | "pseo_hub_cta"
  | "pseo_detail_cta"
  | "kho_de_cta"
  | "faq_cta"
  | "howtouse_cta"
  | "announcement_bar"
  | "home_referral_section"
  | "referral_lp"
  | "blog_sidebar_referral"
  | "blog_inline_referral"
  | "exit_popup_referral"
  | "howtouse_referral"
  | "doccleaner_corner_popup";

export type ContextualAdCreative = {
  id: string;
  campaign: string;
  badge: string;
  headline: string;
  description: string;
  ctaLabel: string;
  targetPath: string;
  bullets: string[];
  samplePrompts: string[];
};

const CREATIVES: Record<
  "teacher" | "exam_2027" | "language" | "uni_student" | "general",
  ContextualAdCreative
> = {
  teacher: {
    id: "teacher",
    campaign: "teacher_suite",
    badge: "Dành cho Giáo viên",
    headline: "Soạn Đề Chuẩn 7991 & Xuất Word/PDF Chỉ 10 Giây",
    description:
      "AI tự tạo đề 3 phần chuẩn Công văn 7991, trộn mã đề tự động, xuất Word/PDF có đáp án và mở Live Game cho cả lớp.",
    ctaLabel: "Tạo Đề Cho Lớp Ngay",
    targetPath: "/",
    bullets: [
      "Chuẩn 3 phần: Nhiều lựa chọn, Đúng/Sai, Trả lời ngắn",
      "Xuất file Word (.docx) & PDF sắc nét kèm ma trận",
      "Mở Phòng Thi Online & Đấu Trường Live miễn phí",
    ],
    samplePrompts: [
      "Đề kiểm tra Toán 12 Chương 1 chuẩn 3 phần",
      "Trắc nghiệm Vật lý 11 Điện trường 45 phút",
      "Đề ôn tập Lịch sử 12 có Đúng/Sai",
    ],
  },
  exam_2027: {
    id: "exam_2027",
    campaign: "exam_2027",
    badge: "Ôn Thi THPT 2027 & ĐGNL",
    headline: "Luyện Đề Chuẩn 3 Phần & Chẩn Đoán Lỗ Hổng AI",
    description:
      "Sinh đề thi thử bám sát cấu trúc THPT 2027, ĐGNL HSA/V-ACT/TSA, chấm điểm tức thì và giải thích chi tiết từng câu.",
    ctaLabel: "Luyện Đề AI Miễn Phí",
    targetPath: "/",
    bullets: [
      "Đúng chuẩn 3 phần mới & cấu trúc ĐGNL 2026–2027",
      "Gia sư AI giải thích từng ý Đúng/Sai khi làm nhầm",
      "Đồng hồ đếm ngược & thống kê điểm mục tiêu",
    ],
    samplePrompts: [
      "Đề thi thử Toán THPT 2027 chuẩn 3 phần",
      "Luyện đề ĐGNL HSA Tư duy định lượng",
      "Đề ôn thi vào lớp 10 môn Tiếng Anh",
    ],
  },
  language: {
    id: "language",
    campaign: "language_hub",
    badge: "Ngoại ngữ & Chứng chỉ",
    headline: "Luyện Từ Vựng & Đề Thi IELTS, TOEIC, VSTEP Thông Minh",
    description:
      "Tạo bộ đề từ vựng, ngữ pháp và đọc hiểu theo band điểm mục tiêu kèm giải thích bẫy chi tiết và flashcard ghi nhớ.",
    ctaLabel: "Mở English Hub Ngay",
    targetPath: "/english",
    bullets: [
      "Hỗ trợ VSTEP, IELTS, TOEIC, HSK, JLPT & Tiếng Anh THPT",
      "Flashcard & quiz trắc nghiệm theo ngữ cảnh thực tế",
      "Phân tích bẫy ngữ pháp & collocation dễ mất điểm",
    ],
    samplePrompts: [
      "30 câu từ vựng VSTEP B1-B2 Reading",
      "Ngữ pháp IELTS Academic Band 7.0+",
      "Từ vựng TOEIC Part 5 hay bẫy",
    ],
  },
  uni_student: {
    id: "uni_student",
    campaign: "uni_pass",
    badge: "Sinh viên Đại học",
    headline: "Ôn Cấp Tốc Đại Cương & Chuyên Ngành Giữ Vững GPA",
    description:
      "Nhập tên học phần hoặc dán slide bài giảng để AI tạo ngay ngân hàng trắc nghiệm sát đề cuối kỳ và giải thích từng câu.",
    ctaLabel: "Tạo Đề Ôn Cuối Kỳ",
    targetPath: "/",
    bullets: [
      "Triết học, Pháp luật đại cương, Kinh tế chính trị",
      "Tạo quiz trực tiếp từ file PDF, Word hoặc ghi chú",
      "Ôn nhanh trọng tâm trước kỳ thi tín chỉ cuối kỳ",
    ],
    samplePrompts: [
      "Trắc nghiệm Triết học Mác-Lênin Chương 1",
      "Pháp luật đại cương câu hỏi tình huống",
      "Kinh tế chính trị Mác-Lênin ôn cuối kỳ",
    ],
  },
  general: {
    id: "general",
    campaign: "ai_quiz_general",
    badge: "QuizKen AI Studio",
    headline: "Biến Mọi Chủ Đề Thành Đề Trắc Nghiệm Trong 3 Giây",
    description:
      "Chỉ cần gõ chủ đề hoặc dán tài liệu — AI tự động tạo câu hỏi, đáp án chuẩn, lời giải chi tiết và xuất file miễn phí.",
    ctaLabel: "Tạo Quiz AI Miễn Phí",
    targetPath: "/",
    bullets: [
      "Hỗ trợ 100+ môn học & kỳ thi tại Việt Nam",
      "Tự động chấm điểm & giải thích chi tiết bằng AI",
      "Miễn phí bắt đầu ngay, không cần cài đặt",
    ],
    samplePrompts: [
      "Tóm tắt & tạo 15 câu trắc nghiệm Sinh học 12",
      "Kiến thức chung Tin học GDPT 2018 Python",
      "Ôn tập Địa lý 12 Vùng kinh tế trọng điểm",
    ],
  },
};

const MATCH_RULES: Array<{
  key: keyof typeof CREATIVES;
  keywords: string[];
}> = [
  {
    key: "teacher",
    keywords: [
      "giao-vien",
      "7991",
      "tron-de",
      "word",
      "docx",
      "pdf",
      "pptx",
      "slide",
      "qr",
      "lop-hoc",
      "day-them",
      "nha-giao",
      "azota",
      "eduquiz",
    ],
  },
  {
    key: "exam_2027",
    keywords: [
      "thpt",
      "2027",
      "2026",
      "dgnl",
      "hsa",
      "v-act",
      "tsa",
      "vao-10",
      "lop-10",
      "lop-11",
      "lop-12",
      "de-thi",
      "tot-nghiep",
      "hoc-ba",
      "thong-tu-22",
    ],
  },
  {
    key: "language",
    keywords: [
      "tieng-anh",
      "ielts",
      "toeic",
      "vstep",
      "hsk",
      "jlpt",
      "tu-vung",
      "flashcard",
      "anki",
      "quizlet",
      "ipa",
    ],
  },
  {
    key: "uni_student",
    keywords: [
      "dai-hoc",
      "triet-hoc",
      "kinh-te",
      "phap-luat",
      "tin-chi",
      "gpa",
      "hoc-bong",
      "apa",
      "ma-tran",
      "cuoi-ky",
    ],
  },
];

const SHORT_BOUNDARY_KEYWORDS = new Set([
  "qr",
  "pdf",
  "hsa",
  "tsa",
  "hsk",
  "ipa",
  "gpa",
  "apa",
]);

function normalizeContextText(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function matchesKeyword(normalizedHaystack: string, keyword: string): boolean {
  if (!normalizedHaystack) return false;
  if (SHORT_BOUNDARY_KEYWORDS.has(keyword)) {
    return new RegExp(`(?:^|-)${keyword}(?:-|$)`).test(normalizedHaystack);
  }
  return normalizedHaystack.includes(keyword);
}

/**
 * Select a tailored Vietnamese ad creative based on page category, tags, and pathname.
 */
export function getContextualAd(ctx?: {
  category?: string;
  tags?: string[];
  pathname?: string;
}): ContextualAdCreative {
  const rawParts = [
    ctx?.category ?? "",
    ...(ctx?.tags ?? []),
    ctx?.pathname ?? "",
  ].filter(Boolean);

  if (rawParts.length === 0) {
    return CREATIVES.general;
  }

  const normalizedHaystack = normalizeContextText(rawParts.join(" "));

  for (const rule of MATCH_RULES) {
    if (rule.keywords.some((kw) => matchesKeyword(normalizedHaystack, kw))) {
      return CREATIVES[rule.key];
    }
  }

  return CREATIVES.general;
}

/**
 * Build an app conversion URL with UTM attribution and optional pre-filled AI prompt.
 */
export function buildConversionUrl(opts: {
  path?: string;
  placement: ConversionPlacement;
  campaign?: string;
  prompt?: string;
  allowManualCreate?: boolean;
}): string {
  const rawPath = opts.path?.trim() || "/";
  const cleanPath = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
  const url = new URL(cleanPath, SITE.appUrl);

  if (
    !opts.allowManualCreate &&
    (url.pathname === "/quiz/create" || url.pathname === "/quiz/create/")
  ) {
    url.pathname = "/";
  }

  if (url.pathname === "/" && !url.searchParams.has("scrollTo")) {
    url.searchParams.set("scrollTo", "generator");
  }

  url.searchParams.set("utm_source", "quizken_landing");
  url.searchParams.set("utm_medium", opts.placement);
  url.searchParams.set("utm_campaign", opts.campaign || "general");

  if (opts.prompt && opts.prompt.trim()) {
    url.searchParams.set("prompt", opts.prompt.trim());
  }

  return url.toString();
}

/**
 * Build a referral-deep-link app URL (?invite=1) with UTM attribution.
 * Intentionally omits scrollTo=generator so the InviteFriendsDialog opens cleanly.
 */
export function buildReferralAppUrl(opts: {
  placement: ConversionPlacement;
  campaign?: string;
}): string {
  const url = new URL("/", SITE.appUrl);
  url.searchParams.set("invite", "1");
  url.searchParams.set("utm_source", "quizken_landing");
  url.searchParams.set("utm_medium", opts.placement);
  url.searchParams.set("utm_campaign", opts.campaign || "pro_42_days");
  return url.toString();
}

/**
 * Safely fire a GA4 conversion_cta_click event if window.gtag is available.
 */
export function trackConversionClick(opts: {
  placement: ConversionPlacement;
  campaign: string;
  targetUrl: string;
  label?: string;
}): void {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", "conversion_cta_click", {
      placement: opts.placement,
      campaign: opts.campaign,
      target_url: opts.targetUrl,
      ...(opts.label ? { label: opts.label } : {}),
    });
  } catch {
    // Ignore analytics errors
  }
}
