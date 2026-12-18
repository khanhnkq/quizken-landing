import { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  Bot,
  Layers,
  Users,
  Zap,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  HelpCircle,
  Download,
  ChevronRight,
  Database,
  Network,
  ShieldCheck,
  Wand2,
  KeyRound,
  Compass,
  Gift,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TrackedAppButton } from "@/components/ui/TrackedAppButton";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/JsonLd";
import { buildAbsoluteUrl } from "@/lib/site";
import {
  buildConversionUrl,
  buildReferralAppUrl,
  type ConversionPlacement,
} from "@/lib/conversion";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title:
    "Hướng Dẫn Sử Dụng QuizKen AI Studio 3.0 Từ A-Z: Đa Nguồn, Mindmap Heatmap, Co-Editor & Live 3 Phần",
  description:
    "Cẩm nang hướng dẫn sử dụng QuizKen AI Studio 3.0: Tạo đề từ YouTube/Web/4 ảnh/PDF, Deep Verify, AI Mindmap Mastery Heatmap, AI Co-Editor, Đề tương đương, Live 3 phần GDPT 2018 & BYOK.",
  path: "/howtouse",
  keywords: [
    "hướng dẫn sử dụng QuizKen",
    "QuizKen AI Studio 3.0",
    "tạo sơ đồ tư duy AI Mastery Heatmap",
    "AI Co-Editor QuizKen",
    "Deep Verify kiểm định câu hỏi",
    "đề tương đương đổi số liệu",
    "tổ chức thi live 3 phần GDPT 2018",
    "hạn mức free BYOK Gemini API key",
  ],
});

type StepAction = {
  title: string;
  content: string;
};

type RelatedLink = {
  label: string;
  href: string;
};

type GuideStep = {
  id: string;
  number: string;
  badge: string;
  title: string;
  description: string;
  icon: typeof Sparkles;
  actions: StepAction[];
  ctaText: string;
  ctaPlacement?: ConversionPlacement;
  ctaCampaign: string;
  ctaLink: string;
  relatedLinks?: RelatedLink[];
};

const steps: GuideStep[] = [
  {
    id: "create-quiz",
    number: "01",
    badge: "Đa Nguồn & Deep Verify",
    title: "Tạo Đề AI Từ Đa Nguồn & Kiểm Định Sâu (Deep Verify)",
    description:
      "Chuyển đổi văn bản, link YouTube, đường dẫn Web, tối đa 4 ảnh chụp đề cương hoặc 1 file PDF (tối đa 10MB) thành bộ đề 3 phần chuẩn GDPT 2018 (tối đa 30 câu/đề), kèm kiểm định 2 bước Deep Verify không tốn thêm quota.",
    icon: Sparkles,
    actions: [
      {
        title: "Bước 1: Chọn nguồn đầu vào linh hoạt",
        content:
          "Nhập chủ đề, dán link YouTube/Web, tải tối đa 4 ảnh hoặc 1 PDF (<= 10MB). Khách có thể làm đề công khai trước khi đăng nhập; Guest Attempt Handoff chuyển tiếp bài đã chấm và câu sai khi đăng nhập, còn Sidebar Resume Quiz giúp nối bài dở.",
      },
      {
        title: "Bước 2: Cấu hình ma trận 3 phần & thang Bloom",
        content:
          "Chọn số câu hỏi (tối đa 30 câu/đề), tỷ lệ 4 mức độ Bloom và cấu trúc 3 phần: Nhiều lựa chọn, Đúng/Sai 4 ý và Trả lời ngắn chuẩn GDPT 2018.",
      },
      {
        title: "Bước 3: Bật Kiểm định sâu (Deep Verify) — 0 quota phụ",
        content:
          "Kích hoạt Deep Verify để AI tự rà soát 2 vòng nhằm loại bỏ ảo giác, đối chiếu logic đáp án và gắn trích dẫn nguồn trực tiếp từ tài liệu mà không trừ thêm lượt quota nào.",
      },
      {
        title: "Bước 4: Prompt Coach & Ghép yêu cầu (Prompt Builder)",
        content:
          "Viết prompt theo 4 phần: Chủ đề cụ thể + Trình độ/Mục tiêu + Phạm vi chương/bài + Dạng câu hỏi/Bẫy. Prompt Coach đánh giá vague/moderate/clear và gợi ý Booster Chips; Prompt Builder cho chọn preset THPT QG, Kiểm tra 15 phút, Đại học hoặc IELTS/TOEIC. Có thể gõ xong rồi nhấn Enter một lần.",
      },
      {
        title: "Bước 5: Tối ưu prompt bằng AI Prompt Enhancer 1-Click",
        content:
          "Nhập ý tưởng ngắn để AI viết lại prompt, gợi ý tối đa 3 phương án thay thế và cấu hình examFormat, difficulty, bloomFocus; chọn Áp dụng kèm cài đặt để dùng. Free có 10 lượt/ngày, Pro và BYOK không giới hạn; Pre-Gate kiểm tra trước khi trừ quota, lỗi mạng/server tạm thời được hoàn lượt.",
      },
      {
        title: "Bước 6: Chọn ngôn ngữ và đổi giao diện",
        content:
          "AI Prompt Enhancer hỗ trợ auto, vi, en, ko, ja và zh. Nút cờ SVG trên Navbar đổi giao diện Việt/Anh chỉ một chạm; lựa chọn ngôn ngữ giao diện khác với ngôn ngữ đầu ra của câu hỏi.",
      },
    ],
    ctaText: "Thử tạo đề AI ngay",
    ctaCampaign: "howtouse_create_quiz",
    ctaLink: buildConversionUrl({
      path: "/",
      placement: "howtouse_cta",
      campaign: "howtouse_create_quiz",
    }),
    relatedLinks: [
      {
        label: "Hướng dẫn tạo đề đa nguồn",
        href: "/blog/tao-de-tu-da-nguon-youtube-web-anh-chup-de-cuong",
      },
      {
        label: "Tìm hiểu Deep Verify 2 vòng",
        href: "/blog/kiem-dinh-sau-deep-verify-chong-ao-giac-ai-tao-de",
      },
      {
        label: "Kho đề chuẩn theo kỳ thi",
        href: "/de-thi",
      },
    ],
  },
  {
    id: "ai-mindmap",
    number: "02",
    badge: "Mindmap & Heatmap",
    title: "Sơ Đồ Tư Duy AI & Bản Đồ Nhiệt Thành Thạo (Mastery Heatmap)",
    description:
      "Tự động dựng sơ đồ tư duy từ bộ Quiz, file PDF hoặc chủ đề bất kỳ; tô màu Mastery Heatmap theo tỷ lệ đúng/sai trên từng nhánh để nhận ra lỗ hổng và luyện tập ngay nhánh yếu.",
    icon: Network,
    actions: [
      {
        title: "Bước 1: Sinh Mindmap từ Quiz, PDF hoặc Chủ đề",
        content:
          "Trong trang kết quả hoặc trình tạo Mindmap, chọn nguồn từ bộ đề vừa làm, tài liệu PDF hoặc từ khóa ôn tập. Gói Free hỗ trợ 3 lượt tạo mindmap/ngày và lưu tối đa 10 mindmap.",
      },
      {
        title: "Bước 2: Đọc bản đồ nhiệt Mastery Heatmap",
        content:
          "Hệ thống tự động đối chiếu lịch sử làm bài để tô màu từng nhánh kiến thức theo mức độ thành thạo. Bạn cũng có thể chỉnh sửa tên node hoặc sắp xếp lại ý ngay trên sơ đồ.",
      },
      {
        title: "Bước 3: Luyện nhánh yếu & xuất PNG/SVG/MD",
        content:
          "Nhấp vào nhánh còn yếu để tạo ngay bài luyện tập tập trung cho đúng phần kiến thức đó, hoặc xuất sơ đồ ra file ảnh PNG, vector SVG và Markdown (.md) để lưu trữ.",
      },
    ],
    ctaText: "Tạo Mindmap AI ngay",
    ctaCampaign: "howtouse_mindmap",
    ctaLink: buildConversionUrl({
      path: "/",
      placement: "howtouse_cta",
      campaign: "howtouse_mindmap",
    }),
    relatedLinks: [
      {
        label: "Hướng dẫn Mindmap & Mastery Heatmap",
        href: "/blog/so-do-tu-duy-ai-mastery-heatmap-on-thi-quizken",
      },
    ],
  },
  {
    id: "manual-editor",
    number: "03",
    badge: "Co-Editor & Đổi Số Liệu",
    title: "Soạn Thủ Công, AI Co-Editor & Đề Tương Đương (Isomorphic Variant)",
    description:
      "Kết hợp trình soạn thủ công hỗ trợ LaTeX với AI Co-Editor để chuyển đổi định dạng câu hỏi, tăng/giảm mức Bloom, mở rộng 1–10 câu không trùng lặp và sinh đề tương đương đổi số liệu chống học vẹt.",
    icon: Wand2,
    actions: [
      {
        title: "Bước 1: Chỉnh sửa bằng AI Co-Editor (quick_add)",
        content:
          "Trên từng câu hỏi, AI Co-Editor cho phép tạo lại câu mới, nâng/hạ mức Bloom, chuyển đổi qua lại Nhiều lựa chọn ↔ Đúng/Sai 4 ý ↔ Trả lời ngắn, tối ưu đáp án nhiễu, đào sâu giải thích và hoàn tác 1 bước (Undo).",
      },
      {
        title: "Bước 2: Mở rộng 1–10 câu không trùng lặp & Soạn thủ công",
        content:
          "Bấm mở rộng để AI viết thêm 1–10 câu cùng chủ đề mà không lặp ý cũ (dùng quota quick_add = 10 lượt/ngày Free), hoặc mở trình soạn thủ công (/quiz/create) để tự gõ câu hỏi và công thức LaTeX ($...$).",
      },
      {
        title: "Bước 3: Tạo Đề tương đương đổi số liệu (Isomorphic Variant)",
        content:
          "Giữ nguyên dạng bài, cấu trúc 3 phần và mức Bloom nhưng thay đổi số liệu và bối cảnh thực tế để học sinh rèn tư duy giải bài thay vì học thuộc đáp án A/B/C/D.",
      },
    ],
    ctaText: "Mở Trình Soạn Thảo",
    ctaCampaign: "howtouse_manual_editor",
    ctaLink: buildConversionUrl({
      path: "/quiz/create",
      placement: "howtouse_cta",
      campaign: "howtouse_manual_editor",
      allowManualCreate: true,
    }),
    relatedLinks: [
      {
        label: "Khám phá AI Co-Editor & mức Bloom",
        href: "/blog/ai-co-editor-chuyen-doi-cau-hoi-va-nang-muc-bloom",
      },
      {
        label: "Cách tạo đề tương đương đổi số liệu",
        href: "/blog/tao-de-tuong-duong-doi-so-lieu-ai-chong-hoc-vet",
      },
    ],
  },
  {
    id: "knowledge-base",
    number: "04",
    badge: "RAG & Sổ Tay Lỗ Hổng",
    title: "Kho Kiến Thức (Knowledge Base) & Sổ Tay Bù Lỗ Hổng (Weakness Profiler)",
    description:
      "Lưu trữ tài liệu gốc trong Knowledge Base (tối đa 3 tài liệu trên gói Free) để AI tạo đề bám sát giáo trình, kết hợp Weakness Profiler tự động gom câu sai và đề xuất bài ôn bù lỗ hổng.",
    icon: Database,
    actions: [
      {
        title: "Bước 1: Tải tài liệu vào Knowledge Base",
        content:
          "Tải lên file PDF/DOCX/TXT (tối đa 10MB/file, lưu tối đa 3 tài liệu trên gói Free). Khi sinh đề từ kho kiến thức, AI ưu tiên trích xuất chính xác từ tài liệu của bạn.",
      },
      {
        title: "Bước 2: Gom lỗi sai tự động vào Sổ tay bù lỗ hổng",
        content:
          "Mọi câu trả lời sai trong chế độ tự luyện hoặc Đấu trường Live đều được Weakness Profiler ghi nhận theo chuyên đề (kể cả bài làm của Guest được đồng bộ khi đăng nhập).",
      },
      {
        title: "Bước 3: Luyện lại & xem giải thích AI chi tiết",
        content:
          "Bấm giải thích chi tiết (5 lượt/ngày trên gói Free) để hiểu rõ bẫy sai và tạo đề ôn tập bù đúng các mảng kiến thức còn hổng.",
      },
    ],
    ctaText: "Quản lý Kho Tài Liệu",
    ctaCampaign: "howtouse_knowledge_base",
    ctaLink: buildConversionUrl({
      path: "/",
      placement: "howtouse_cta",
      campaign: "howtouse_knowledge_base",
    }),
    relatedLinks: [
      {
        label: "Khám phá Kho đề cộng đồng",
        href: "/kho-de",
      },
      {
        label: "Bộ công cụ học tập miễn phí",
        href: "/cong-cu",
      },
    ],
  },
  {
    id: "flashcard",
    number: "05",
    badge: "Ghi Nhớ Khoa Học",
    title: "Học Flashcard Spaced Repetition (SM-2) & English Hub",
    description:
      "Ghi nhớ từ vựng tiếng Anh theo khung CEFR, công thức Toán Lý Hóa và thuật ngữ chuyên ngành dài hạn nhờ thuật toán lặp lại ngắt quãng SM-2.",
    icon: Layers,
    actions: [
      {
        title: "Bước 1: Tạo bộ thẻ hoặc chọn bộ từ vựng sẵn",
        content:
          "Tạo Flashcard trực tiếp từ tài liệu ôn tập hoặc truy cập QuizKen English Hub để học từ vựng theo cấp độ A1–C2, TOEIC, IELTS, VSTEP.",
      },
      {
        title: "Bước 2: Lật thẻ gợi nhớ chủ động (Active Recall)",
        content:
          "Đọc gợi ý mặt trước, tự nhớ lại đáp án trước khi lật mặt sau và đánh giá mức độ nhớ để thuật toán SM-2 điều chỉnh lịch lặp lại.",
      },
      {
        title: "Bước 3: Ôn tập đúng điểm rơi quên",
        content:
          "Hệ thống tự lên lịch ôn thẻ sắp quên hàng ngày, giảm tối đa thời gian học thuộc mà vẫn giữ trí nhớ bền vững trước kỳ thi.",
      },
    ],
    ctaText: "Khám phá English Hub",
    ctaCampaign: "howtouse_flashcard",
    ctaLink: buildConversionUrl({
      path: "/english",
      placement: "howtouse_cta",
      campaign: "howtouse_flashcard",
    }),
  },
  {
    id: "multiplayer",
    number: "06",
    badge: "Live 3 Phần & 1v1",
    title: "Đấu Trường Live 3 Phần GDPT 2018 & Thách Đấu 1v1",
    description:
      "Tổ chức Live Match đủ 3 dạng câu hỏi GDPT 2018 qua PIN/QR, hỗ trợ khách không cần đăng nhập, Late Join, khôi phục phiên 4 giờ, thách đấu 1v1 và nút SFX đồng bộ; giao diện tối ưu hướng tới 60+ FPS.",
    icon: Users,
    actions: [
      {
        title: "Bước 1: Mở phòng Live bằng mã PIN & QR Code",
        content:
          "Chọn bộ đề gồm Nhiều lựa chọn, Đúng/Sai 4 ý hoặc Trả lời ngắn rồi mở Live. Học sinh quét QR hoặc nhập PIN tại Game Lobby để tham gia ngay mà không cần đăng ký tài khoản.",
      },
      {
        title: "Bước 2: Late Join & Khôi phục phiên trong 4 giờ",
        content:
          "Học sinh vào lớp trễ vẫn có thể tham gia ngang trận (Late Join) mà không cần tạo lại phòng. Nếu rớt mạng hay tải lại trang, hệ thống tự khôi phục phiên thi trong vòng 4 giờ.",
      },
      {
        title: "Bước 3: Thách đấu 1v1 & Đồng bộ lỗ hổng",
        content:
          "Ngoài đấu trường lớp học, người học có thể tạo kèo 1v1. Nút bật/tắt SFX một chạm được đồng bộ giữa Navbar và màn Live Match; câu sai sau trận đấu được lưu vào Sổ tay bù lỗ hổng.",
      },
      {
        title: "Bước 4: Tắt/bật SFX và chơi trên thiết bị phổ thông",
        content:
          "Chuyển trạng thái âm thanh một lần để đồng bộ trong các màn Live Match. Tối ưu giao diện giảm hiệu ứng nặng và hướng tới tương tác 60+ FPS; kết quả thực tế tùy thiết bị, trình duyệt và mạng.",
      },
    ],
    ctaText: "Vào sảnh Game Lobby",
    ctaCampaign: "howtouse_multiplayer",
    ctaLink: buildConversionUrl({
      path: "/game/lobby",
      placement: "howtouse_cta",
      campaign: "howtouse_multiplayer",
    }),
    relatedLinks: [
      {
        label: "Hướng dẫn thi Live 3 phần & 1v1",
        href: "/blog/to-chuc-thi-live-3-phan-gdpt-2018-va-thach-dau-1v1",
      },
    ],
  },
  {
    id: "export-print",
    number: "07",
    badge: "In Ấn & LMS",
    title: "Xuất File PDF/Word In Ấn Chuẩn Bộ & Xuất Chuẩn LMS",
    description:
      "Trộn nhiều mã đề khác nhau, xuất phiếu trả lời trắc nghiệm in ấn khổ A4 hoặc xuất file tương thích Moodle/Canvas cho giáo viên.",
    icon: Download,
    actions: [
      {
        title: "Bước 1: Chọn bộ đề trong thư viện cá nhân",
        content:
          "Mở đề thi đã kiểm định xong (gói Free lưu tối đa 20 đề thi và 10 mindmap) rồi chọn menu Xuất đề & In ấn.",
      },
      {
        title: "Bước 2: Chọn PDF in ấn hoặc gói LMS",
        content:
          "Hỗ trợ xuất PDF căn lề chuẩn A4 kèm bảng đáp án, giữ sắc nét công thức Toán/Lý/Hóa KaTeX hoặc xuất định dạng nhập Moodle/Canvas.",
      },
      {
        title: "Bước 3: Kết hợp thêm bộ công cụ tiện ích",
        content:
          "Bạn có thể kết hợp thêm các tiện ích miễn phí trên QuizKen như Trộn đề online, Tạo phiếu tô đáp án 2027 và Tạo ma trận Công văn 7991.",
      },
    ],
    ctaText: "Xem thư viện đề mẫu",
    ctaCampaign: "howtouse_export_print",
    ctaLink: buildConversionUrl({
      path: "/quiz/library",
      placement: "howtouse_cta",
      campaign: "howtouse_export_print",
    }),
    relatedLinks: [
      {
        label: "Mở bộ 33+ Công cụ miễn phí",
        href: "/cong-cu",
      },
      {
        label: "Kho đề thi mẫu các môn",
        href: "/de-thi",
      },
    ],
  },
  {
    id: "ai-tutor",
    number: "08",
    badge: "Quít Quít, Quota & BYOK",
    title: "Trợ Lý AI Quít Quít, Hạn Mức Free Hàng Ngày & Chế Độ BYOK",
    description:
      "Hỏi bài và tạo quiz nhanh cùng trợ lý Quít Quít (10 lượt chat/ngày trên Free), nắm rõ hạn mức reset mỗi ngày lúc 00:00 (UTC+7) và cách gắn Gemini API Key cá nhân (BYOK).",
    icon: Bot,
    actions: [
      {
        title: "Bước 1: Chat cùng Quít Quít không cần tag @",
        content:
          "Truy cập /chat để hỏi bài tập, nhờ giải thích khái niệm hoặc tạo nhanh bộ quiz. Gói Free cấp sẵn 10 lượt chat AI mỗi ngày và tự động làm mới lúc 00:00 giờ Việt Nam (UTC+7).",
      },
      {
        title: "Bước 2: Nắm rõ hạn mức Free hàng ngày",
        content:
          "Quota Free làm mới lúc 00:00 giờ Việt Nam (UTC+7): 5 quiz, 3 file_quiz, 10 prompt_enhance, 10 quick_add, 5 giải thích AI, 5 kiểm tra nội dung, 3 web_search (Pro = 10), 10 chat và 3 mindmap/ngày. Lưu tối đa 20 đề, 10 mindmap và 3 tài liệu Knowledge Base.",
      },
      {
        title: "Bước 3: Gắn Gemini API Key cá nhân (BYOK)",
        content:
          "Pro và BYOK không giới hạn 7 tác vụ quiz, file_quiz, explanation, quick_add, check_content, mindmap và prompt_enhance. BYOK không mở khóa web_search, chat hoặc giới hạn lưu trữ; các quyền này vẫn theo hạng gói.",
      },
    ],
    ctaText: "Vào phòng Chat Quít Quít",
    ctaCampaign: "howtouse_ai_tutor",
    ctaLink: buildConversionUrl({
      path: "/chat",
      placement: "howtouse_cta",
      campaign: "howtouse_ai_tutor",
    }),
    relatedLinks: [
      {
        label: "So sánh QuizKen vs NotebookLM & ChatGPT",
        href: "/blog/so-sanh-quizken-ai-studio-3-vs-notebooklm-chatgpt-on-thi",
      },
    ],
  },
  {
    id: "referral-pro",
    number: "09",
    badge: "PRO TRIAL PASS • 0Đ",
    title: "Mời Bạn Học Chung Để Nhận 14–42 Ngày QuizKen Pro Miễn Phí",
    description:
      "Chương trình Give & Get 2 chiều: chia sẻ link mời cá nhân để cả bạn và người bạn mới đều nhận ngay +14 ngày QuizKen Pro miễn phí (tối đa 3 bạn = 42 ngày / 6 tuần Pro 0đ, không cần thẻ tín dụng, không tự gia hạn).",
    icon: Gift,
    actions: [
      {
        title: "Bước 1: Lấy link mời cá nhân (?ref=<CODE>)",
        content:
          "Bấm Lấy link mời để mở hộp thoại giới thiệu trong QuizKen và sao chép liên kết dạng https://app.quizken.com/?ref=<CODE>.",
      },
      {
        title: "Bước 2: Bạn mới đăng nhập Google trong 24 giờ",
        content:
          "Bạn bè tạo tài khoản mới trong vòng 24 giờ, chưa từng nhận thưởng referral trước đó (không tự mời chính mình) và đăng nhập qua Google.",
      },
      {
        title: "Bước 3: Cộng dồn tới 42 ngày Pro (0đ)",
        content:
          "Cả hai nhận ngay +14 ngày Pro (100+ đề, 100 lịch sử, Knowledge Base không giới hạn, 10 web_search/ngày, chat không giới hạn). Hết hạn tự quay về Free.",
      },
    ],
    ctaText: "Lấy link mời nhận Pro",
    ctaPlacement: "howtouse_referral",
    ctaCampaign: "pro_42_days",
    ctaLink: buildReferralAppUrl({ placement: "howtouse_referral" }),
    relatedLinks: [
      {
        label: "Trang chi tiết PRO TRIAL PASS (/pro-mien-phi)",
        href: "/pro-mien-phi",
      },
      {
        label: "Hướng dẫn nhận 2 tuần đến 42 ngày QuizKen Pro",
        href: "/blog/cach-nhan-2-tuan-den-42-ngay-quizken-pro-mien-phi",
      },
    ],
  },
];

const quickHighlights = [
  {
    icon: Zap,
    label: "Đa Nguồn & Deep Verify",
    desc: "YouTube, Web, 4 ảnh, PDF <= 10MB; kiểm định 0 quota",
  },
  {
    icon: Network,
    label: "AI Mindmap & Heatmap",
    desc: "Đo độ thành thạo từng nhánh & xuất PNG/SVG/MD",
  },
  {
    icon: Wand2,
    label: "Co-Editor & Đổi Số Liệu",
    desc: "Đổi dạng câu, chỉnh Bloom & tạo đề tương đương",
  },
  {
    icon: KeyRound,
    label: "Live 3 Phần & BYOK",
    desc: "Thi Live Late Join, 1v1 & dùng Gemini Key riêng",
  },
];

const freeQuotaRows = [
  {
    feature: "Tạo đề AI từ chủ đề / văn bản (quiz)",
    freeLimit: "5 lượt / ngày",
    withByok: "Không giới hạn",
  },
  {
    feature: "AI Prompt Enhancer (prompt_enhance)",
    freeLimit: "10 lượt / ngày",
    withByok: "Không giới hạn",
  },
  {
    feature: "Tạo đề từ PDF / 4 ảnh / tài liệu (file_quiz)",
    freeLimit: "3 lượt / ngày (<= 10MB/file)",
    withByok: "Không giới hạn",
  },
  {
    feature: "AI Co-Editor & Mở rộng 1–10 câu (quick_add)",
    freeLimit: "10 lượt / ngày",
    withByok: "Không giới hạn",
  },
  {
    feature: "AI Mindmap (Quiz / PDF / Chủ đề)",
    freeLimit: "3 lượt / ngày (lưu 10 mindmap)",
    withByok: "Không giới hạn lượt (lưu theo gói)",
  },
  {
    feature: "Giải thích AI & Kiểm tra nội dung",
    freeLimit: "5 + 5 lượt / ngày",
    withByok: "Không giới hạn",
  },
  {
    feature: "Deep Verify (Kiểm định sâu + trích dẫn)",
    freeLimit: "0 quota phụ",
    withByok: "0 quota phụ",
  },
  {
    feature: "Tìm kiếm Web (web_search) & Chat Quít Quít",
    freeLimit: "3 web_search (Pro: 10) • 10 chat / ngày",
    withByok: "Theo hạng gói hiện tại",
  },
  {
    feature: "Dung lượng lưu trữ (Đề thi / Knowledge Base)",
    freeLimit: "20 đề thi • 3 tài liệu KB • 30 câu/đề",
    withByok: "Theo hạng gói hiện tại",
  },
];

const resourceLinks = [
  {
    title: "Sơ đồ tư duy AI & Mastery Heatmap",
    desc: "Cách đọc bản đồ nhiệt theo nhánh kiến thức và luyện tập đúng phần còn yếu.",
    href: "/blog/so-do-tu-duy-ai-mastery-heatmap-on-thi-quizken",
    badge: "Hướng dẫn Mindmap",
  },
  {
    title: "Tạo đề tương đương đổi số liệu",
    desc: "Sinh biến thể đẳng cấu giữ nguyên mức Bloom giúp học sinh thoát học vẹt.",
    href: "/blog/tao-de-tuong-duong-doi-so-lieu-ai-chong-hoc-vet",
    badge: "Chống học vẹt",
  },
  {
    title: "AI Co-Editor & Nâng/hạ mức Bloom",
    desc: "Chuyển đổi Nhiều lựa chọn ↔ Đúng/Sai 4 ý ↔ Trả lời ngắn chỉ với 1 bấm.",
    href: "/blog/ai-co-editor-chuyen-doi-cau-hoi-va-nang-muc-bloom",
    badge: "AI Co-Editor",
  },
  {
    title: "Kiểm định sâu Deep Verify chống ảo giác",
    desc: "Cơ chế AI tự phản biện 2 vòng và gắn trích dẫn nguồn không tốn quota phụ.",
    href: "/blog/kiem-dinh-sau-deep-verify-chong-ao-giac-ai-tao-de",
    badge: "Deep Verify",
  },
  {
    title: "Tổ chức thi Live 3 phần GDPT 2018 & 1v1",
    desc: "Hướng dẫn mở phòng PIN/QR, Late Join, khôi phục phiên 4 giờ và kèo 1v1.",
    href: "/blog/to-chuc-thi-live-3-phan-gdpt-2018-va-thach-dau-1v1",
    badge: "Live Arena",
  },
  {
    title: "Tạo đề đa nguồn: YouTube, Web, 4 Ảnh & PDF",
    desc: "Quy trình biến video bài giảng, trang web và ảnh đề cương thành đề thi chuẩn.",
    href: "/blog/tao-de-tu-da-nguon-youtube-web-anh-chup-de-cuong",
    badge: "Đa nguồn + BYOK",
  },
  {
    title: "Nhận 14–42 ngày QuizKen Pro miễn phí (0đ)",
    desc: "Hướng dẫn mời bạn học Give & Get 2 chiều và so sánh Free, BYOK vs QuizKen Pro.",
    href: "/blog/cach-nhan-2-tuan-den-42-ngay-quizken-pro-mien-phi",
    badge: "PRO TRIAL PASS",
  },
];

const faqs = [
  {
    q: "Hạn mức miễn phí (Free) mỗi ngày trên QuizKen là bao nhiêu và khi nào được làm mới?",
    a: "Tài khoản Free được cấp lại quota mỗi ngày vào 00:00 giờ Việt Nam (UTC+7): 5 lượt quiz, 3 lượt file_quiz, 10 lượt prompt_enhance, 10 lượt quick_add, 5 lượt giải thích AI, 5 lượt kiểm tra nội dung, 3 lượt web_search (Pro là 10), 10 lượt chat và 3 lượt mindmap. Mỗi đề tối đa 30 câu, file tối đa 10MB, kho Knowledge Base lưu 3 tài liệu, cùng tối đa 20 đề thi và 10 mindmap. Pro/BYOK không giới hạn prompt_enhance.",
  },
  {
    q: "Gắn Gemini API Key cá nhân (BYOK) mở khóa được những tính năng nào?",
    a: "BYOK mở khóa không giới hạn 7 tác vụ AI: quiz, file_quiz, explanation, quick_add, check_content, mindmap và prompt_enhance. BYOK không mở khóa web_search, chat hay giới hạn lưu trữ; Pro có quyền lợi theo hạng gói.",
  },
  {
    q: "Kiểm định sâu (Deep Verify) có tốn thêm quota không và hoạt động thế nào?",
    a: "Không, Deep Verify tốn 0 quota phụ. Đây là cơ chế AI tự kiểm định 2 giai đoạn kết hợp gắn trích dẫn nguồn từ tài liệu gốc để phát hiện câu hỏi mơ hồ, sai đáp án hoặc suy diễn ngoài bài học trước khi bạn lưu hay giao bài cho lớp.",
  },
  {
    q: "Đề tương đương (Isomorphic Variant) và AI Co-Editor giúp ích gì cho việc ôn thi?",
    a: "AI Co-Editor cho phép chỉnh từng câu hỏi bằng cách tạo lại câu mới, nâng hoặc hạ mức Bloom, chuyển đổi qua lại giữa Nhiều lựa chọn ↔ Đúng/Sai 4 ý ↔ Trả lời ngắn, tối ưu đáp án nhiễu, mở rộng thêm 1–10 câu không trùng lặp và hoàn tác 1 bước. Trong khi đó, Đề tương đương giữ nguyên cấu trúc dạng bài và mức độ nhưng đổi số liệu/ngữ cảnh để chống học vẹt đáp án.",
  },
  {
    q: "Học sinh hoặc khách vãng lai làm bài khi chưa đăng nhập có bị mất kết quả không?",
    a: "Không. Khách (Guest) có thể làm và chấm đề công khai trước khi đăng nhập. Guest Attempt Handoff chuyển bài đã chấm và câu sai vào tài khoản sau khi đăng nhập; Sidebar Resume Quiz giúp tiếp tục bài còn dở.",
  },
  {
    q: "Đấu trường Live Arena có hỗ trợ đề 3 phần GDPT 2018 và xử lý rớt mạng ra sao?",
    a: "Có. Live Arena hỗ trợ 3 dạng câu hỏi GDPT 2018, PIN/QR, Late Join, khôi phục phiên 4 giờ và 1v1. Nút bật/tắt SFX một chạm đồng bộ giữa Navbar và màn đấu trực tiếp.",
  },
];

export default function HowToUsePage() {
  const heroCtaUrl = buildConversionUrl({
    path: "/",
    placement: "howtouse_cta",
    campaign: "howtouse_hero",
  });
  const bottomCtaUrl = buildConversionUrl({
    path: "/",
    placement: "howtouse_cta",
    campaign: "howtouse_bottom",
  });
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Hướng dẫn sử dụng nền tảng tạo đề thi và học tập thông minh QuizKen AI Studio 3.0",
    description:
      "Quy trình từng bước sử dụng QuizKen AI Studio 3.0: tạo đề AI đa nguồn, Deep Verify, AI Mindmap Mastery Heatmap, AI Co-Editor, Đề tương đương, Knowledge Base, Live 3 phần GDPT 2018, 1v1 Duel và BYOK.",
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.description,
      url: buildAbsoluteUrl(`/howtouse#${s.id}`),
    })),
  };

  const breadcrumbs = breadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Hướng dẫn sử dụng", path: "/howtouse" },
  ]);

  return (
    <>
      <JsonLd data={[howToSchema, breadcrumbs]} />

      <div className="bg-background">
        {/* Hero Header */}
        <section className="py-14 sm:py-20">
          <Container className="text-center">
            <div className="mx-auto max-w-3xl space-y-5">
              <Badge>
                <BookOpen className="h-3.5 w-3.5" />
                Cẩm Nang QuizKen AI Studio 3.0
              </Badge>
              <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Hướng Dẫn Sử Dụng QuizKen Từ A-Z
              </h1>
              <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Làm chủ trọn bộ tính năng mới trên QuizKen: Tạo đề đa nguồn
                (YouTube, Web, 4 ảnh, PDF), kiểm định 2 bước Deep Verify, AI
                Mindmap + Mastery Heatmap, AI Co-Editor, Đề tương đương đổi số
                liệu, Live 3 phần GDPT 2018 và chế độ BYOK.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <TrackedAppButton
                  href={heroCtaUrl}
                  placement="howtouse_cta"
                  campaign="howtouse_hero"
                  trackingLabel="Bắt Đầu Tạo Quiz Ngay"
                  variant="primary"
                  size="md"
                  className="h-10 rounded-xl border-0 shadow-none"
                >
                  Bắt Đầu Tạo Quiz Ngay
                  <ArrowRight className="h-4 w-4" />
                </TrackedAppButton>
                <Button
                  href="#steps-guide"
                  variant="secondary"
                  size="md"
                  className="h-10 rounded-xl border-0 shadow-none"
                >
                  Xem Chi Tiết Từng Bước
                </Button>
                <Button
                  href="/de-thi"
                  variant="outline"
                  size="md"
                  className="h-10 rounded-xl border-0 shadow-none"
                >
                  Kho Đề Mẫu 2027
                </Button>
              </div>
            </div>
          </Container>
        </section>

        {/* Quick Feature Grid */}
        <section className="py-4">
          <Container>
            <div className="rounded-2xl border border-border/70 bg-card/85 p-4 shadow-none backdrop-blur-none sm:p-5">
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {quickHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col items-center rounded-xl border-0 bg-foreground/[0.04] p-4 text-center shadow-none dark:bg-foreground/[0.06]"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border-0 bg-foreground/[0.06] text-foreground shadow-none">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <h2 className="font-heading text-sm font-bold text-foreground sm:text-base">
                      {item.label}
                    </h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Detailed Step-by-Step Guide */}
        <section id="steps-guide" className="py-12 sm:py-16">
          <Container className="space-y-6">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.id}
                  id={step.id}
                  className="scroll-mt-24 rounded-2xl border border-border/70 bg-card/85 p-6 shadow-none backdrop-blur-none sm:p-8"
                >
                  <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-0 bg-foreground/[0.04] font-heading text-lg font-bold text-foreground shadow-none dark:bg-foreground/[0.06]">
                        {step.number}
                      </div>
                      <div className="space-y-2">
                        <Badge>
                          <Icon className="h-3.5 w-3.5" />
                          {step.badge}
                        </Badge>
                        <h2 className="font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                          {step.title}
                        </h2>
                        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                          {step.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0">
                      <TrackedAppButton
                        href={step.ctaLink}
                        placement={step.ctaPlacement || "howtouse_cta"}
                        campaign={step.ctaCampaign}
                        trackingLabel={step.ctaText}
                        variant="secondary"
                        size="sm"
                        className="h-9 rounded-xl border-0 shadow-none"
                      >
                        {step.ctaText}
                        <ChevronRight className="h-4 w-4" />
                      </TrackedAppButton>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {step.actions.map((act) => (
                      <div
                        key={act.title}
                        className="flex flex-col justify-between space-y-2 rounded-xl border-0 bg-foreground/[0.04] p-4 shadow-none dark:bg-foreground/[0.06]"
                      >
                        <div className="space-y-2">
                          <div className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <h3 className="font-heading text-sm font-semibold text-foreground">
                              {act.title}
                            </h3>
                          </div>
                          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                            {act.content}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {step.relatedLinks && step.relatedLinks.length > 0 && (
                    <div className="mt-4 flex flex-wrap items-center gap-2 pt-1">
                      <span className="text-xs font-medium text-muted-foreground">
                        Xem thêm:
                      </span>
                      {step.relatedLinks.map((link) => (
                        <Link
                          prefetch={false}
                          key={link.href}
                          href={link.href}
                          className="inline-flex items-center gap-1 rounded-lg bg-foreground/[0.04] px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-foreground/[0.08] dark:bg-foreground/[0.06]"
                        >
                          <span>{link.label}</span>
                          <ChevronRight className="h-3 w-3" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </Container>
        </section>

        {/* Quota & BYOK Summary + Deep-dive Guides */}
        <section id="quota-byok" className="py-6 sm:py-10">
          <Container className="space-y-8">
            <div className="rounded-2xl border border-border/70 bg-card/85 p-6 shadow-none backdrop-blur-none sm:p-8">
              <div className="space-y-2">
                <Badge>
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Minh Bạch Hạn Mức • Reset 00:00 (UTC+7)
                </Badge>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Bảng Hạn Mức Gói Miễn Phí (Free) &amp; Chế Độ BYOK
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Mọi tài khoản Free đều được làm mới quota hàng ngày lúc 00:00
                  giờ Việt Nam (UTC+7). Nếu có Gemini API Key cá nhân (BYOK),
                  bạn có thể gắn để dùng không giới hạn các tác vụ AI cốt lõi.
                </p>
              </div>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border/70 text-xs uppercase tracking-wide text-muted-foreground">
                      <th className="py-3 pr-4 font-semibold">Tính năng</th>
                      <th className="py-3 pr-4 font-semibold">Gói Free</th>
                      <th className="py-3 font-semibold">
                        Khi dùng Gemini Key cá nhân (BYOK)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {freeQuotaRows.map((row) => (
                      <tr key={row.feature}>
                        <td className="py-3 pr-4 font-medium text-foreground">
                          {row.feature}
                        </td>
                        <td className="py-3 pr-4 text-muted-foreground">
                          {row.freeLimit}
                        </td>
                        <td className="py-3 font-medium text-primary">
                          {row.withByok}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Gói Pro (hoặc{" "}
                <Link
                  prefetch={false}
                  href="/pro-mien-phi"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Pro Trial Pass miễn phí 14–42 ngày
                </Link>
                ) mở khóa không giới hạn cả 7 tác vụ AI (quiz, file_quiz,
                explanation, quick_add, check_content, mindmap và
                prompt_enhance), cùng chat không giới hạn, 10 web_search/ngày,
                100+ bộ đề và Knowledge Base không giới hạn.
              </p>
            </div>

            <div className="rounded-2xl border border-border/70 bg-card/85 p-6 shadow-none backdrop-blur-none sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="space-y-2">
                  <Badge>
                    <Compass className="h-3.5 w-3.5" />
                    Tài Nguyên Chuyên Sâu
                  </Badge>
                  <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Đọc Hướng Dẫn Từng Tính Năng &amp; Khám Phá Hệ Sinh Thái
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    prefetch={false}
                    href="/de-thi"
                    className="inline-flex items-center gap-1 rounded-xl bg-foreground/[0.05] px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:text-primary"
                  >
                    Đề thi (/de-thi)
                  </Link>
                  <Link
                    prefetch={false}
                    href="/kho-de"
                    className="inline-flex items-center gap-1 rounded-xl bg-foreground/[0.05] px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:text-primary"
                  >
                    Kho đề (/kho-de)
                  </Link>
                  <Link
                    prefetch={false}
                    href="/cong-cu"
                    className="inline-flex items-center gap-1 rounded-xl bg-foreground/[0.05] px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:text-primary"
                  >
                    Công cụ (/cong-cu)
                  </Link>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {resourceLinks.map((item) => (
                  <Link
                    prefetch={false}
                    key={item.href}
                    href={item.href}
                    className="group flex flex-col justify-between rounded-xl border-0 bg-foreground/[0.04] p-4 shadow-none transition-colors hover:bg-foreground/[0.07] dark:bg-foreground/[0.06]"
                  >
                    <div className="space-y-2">
                      <span className="inline-block rounded-md bg-foreground/[0.06] px-2 py-0.5 text-[11px] font-semibold text-primary">
                        {item.badge}
                      </span>
                      <h3 className="font-heading text-sm font-bold text-foreground group-hover:text-primary sm:text-base">
                        {item.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      Đọc bài hướng dẫn
                      <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* FAQ Section */}
        <section className="py-12 sm:py-16">
          <Container>
            <div className="mx-auto max-w-3xl space-y-8">
              <div className="space-y-3 text-center">
                <Badge>
                  <HelpCircle className="h-3.5 w-3.5" />
                  Giải Đáp Thắc Mắc
                </Badge>
                <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Câu Hỏi Thường Gặp Khi Sử Dụng
                </h2>
              </div>

              <div className="space-y-3">
                {faqs.map((f) => (
                  <div
                    key={f.q}
                    className="space-y-3 rounded-2xl border border-border/70 bg-card/85 p-5 shadow-none backdrop-blur-none sm:p-6"
                  >
                    <h3 className="flex items-start gap-2.5 font-heading text-base font-semibold text-foreground">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-foreground/[0.06] text-xs font-bold text-foreground">
                        Q
                      </span>
                      <span>{f.q}</span>
                    </h3>
                    <div className="rounded-xl border-0 bg-foreground/[0.04] p-4 text-sm leading-relaxed text-muted-foreground shadow-none dark:bg-foreground/[0.06]">
                      {f.a}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-2 text-center">
                <p className="text-sm text-muted-foreground">
                  Vẫn còn câu hỏi chưa được giải đáp?
                </p>
                <Button
                  href="/faq"
                  variant="secondary"
                  size="md"
                  className="h-10 rounded-xl border-0 shadow-none"
                >
                  Xem tất cả câu hỏi tại trang FAQ
                </Button>
              </div>
            </div>
          </Container>
        </section>

        {/* Bottom CTA Banner */}
        <section className="py-12 sm:py-20">
          <Container>
            <div className="rounded-2xl border border-border/70 bg-card/85 p-8 text-center shadow-none backdrop-blur-none sm:p-12">
              <div className="mx-auto max-w-2xl space-y-5">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Sẵn Sàng Trải Nghiệm QuizKen AI Studio 3.0?
                </h2>
                <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Tạo đề từ PDF, ảnh chụp, YouTube hoặc Web URL, vẽ AI Mindmap
                  kèm Mastery Heatmap và tổ chức thi Live 3 phần miễn phí ngay
                  hôm nay.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <TrackedAppButton
                    href={bottomCtaUrl}
                    placement="howtouse_cta"
                    campaign="howtouse_bottom"
                    trackingLabel="Tạo Bài Kiểm Tra Miễn Phí"
                    variant="primary"
                    size="md"
                    className="h-10 rounded-xl border-0 shadow-none"
                  >
                    Tạo Bài Kiểm Tra Miễn Phí
                    <ArrowRight className="h-4 w-4" />
                  </TrackedAppButton>
                  <Button
                    href="/blog/quizken-cap-nhat-moi"
                    variant="secondary"
                    size="md"
                    className="h-10 rounded-xl border-0 shadow-none"
                  >
                    Xem Ghi Chú Phát Hành 3.0
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </div>
    </>
  );
}
