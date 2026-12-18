import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Gift,
  HelpCircle,
  ShieldCheck,
  Sparkles,
  Ticket,
  Users,
  X,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { TrackedAppButton } from "@/components/ui/TrackedAppButton";
import { JsonLd } from "@/components/JsonLd";
import { buildReferralAppUrl } from "@/lib/conversion";
import {
  breadcrumbSchema,
  buildMetadata,
  faqSchema,
  webPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Nhận 14–42 Ngày QuizKen Pro Miễn Phí (PRO TRIAL PASS 0đ)",
  description:
    "Mời bạn học dùng QuizKen để cả hai cùng nhận ngay +14 ngày QuizKen Pro miễn phí. Tối đa 3 bạn = 42 ngày (6 tuần) Pro 0đ, không cần thẻ tín dụng, không tự gia hạn.",
  path: "/pro-mien-phi",
  keywords: [
    "QuizKen Pro miễn phí",
    "PRO TRIAL PASS QuizKen",
    "mời bạn bè nhận QuizKen Pro",
    "42 ngày QuizKen Pro 0đ",
    "so sánh Free BYOK và QuizKen Pro",
    "link giới thiệu QuizKen",
  ],
});

const MILESTONES = [
  {
    step: "Mời 1 bạn mới",
    days: "+14 ngày Pro",
    subtitle: "2 tuần trải nghiệm Pro trọn vẹn",
    desc: "Ngay khi bạn mới tạo tài khoản (trong vòng 24 giờ) và đăng nhập qua link mời của bạn, cả hai lập tức nhận +14 ngày QuizKen Pro.",
  },
  {
    step: "Mời 2 bạn mới",
    days: "+28 ngày Pro",
    subtitle: "4 tuần ôn thi & soạn đề tăng tốc",
    desc: "Thời hạn Pro được cộng dồn trực tiếp lên ngày hết hạn hiện tại. Phù hợp ôn thi giữa kỳ, cuối kỳ hoặc chuẩn bị đề kiểm tra cho cả lớp.",
  },
  {
    step: "Mời 3 bạn mới",
    days: "42 ngày Pro",
    subtitle: "Tối đa 6 tuần Pro miễn phí",
    desc: "Đạt mốc tối đa 3 người bạn hợp lệ/người mời để mở khóa trọn vẹn 42 ngày QuizKen Pro 0đ — không cần thẻ, không tự gia hạn.",
  },
] as const;

const COMPARISON_ROWS = [
  {
    feature: "Tạo đề AI từ chủ đề (quiz)",
    free: "5 lượt / ngày",
    byok: "Không giới hạn",
    pro: "Không giới hạn",
  },
  {
    feature: "Tạo đề từ PDF / 4 ảnh (file_quiz)",
    free: "3 lượt / ngày (≤ 10MB)",
    byok: "Không giới hạn",
    pro: "Không giới hạn",
  },
  {
    feature: "AI Mindmap (mindmap)",
    free: "3 lượt / ngày",
    byok: "Không giới hạn",
    pro: "Không giới hạn",
  },
  {
    feature: "Giải thích AI chi tiết (explanation)",
    free: "5 lượt / ngày",
    byok: "Không giới hạn",
    pro: "Không giới hạn",
  },
  {
    feature: "Kiểm tra nội dung AI (check_content)",
    free: "5 lượt / ngày",
    byok: "Không giới hạn",
    pro: "Không giới hạn",
  },
  {
    feature: "AI Co-Editor & mở rộng câu (quick_add)",
    free: "10 lượt / ngày",
    byok: "Không giới hạn",
    pro: "Không giới hạn",
  },
  {
    feature: "Tìm kiếm Web AI (web_search)",
    free: "3 lượt / ngày",
    byok: "3 lượt / ngày (theo gói)",
    pro: "10 lượt / ngày",
  },
  {
    feature: "Chat trợ lý AI Quít Quít (chat)",
    free: "10 lượt / ngày",
    byok: "10 lượt / ngày (theo gói)",
    pro: "Không giới hạn",
  },
  {
    feature: "Lưu trữ đề thi",
    free: "Tối đa 20 đề",
    byok: "Tối đa 20 đề (theo gói)",
    pro: "100+ đề thi",
  },
  {
    feature: "Kho Kiến thức (Knowledge Base)",
    free: "Tối đa 3 tài liệu",
    byok: "Tối đa 3 tài liệu (theo gói)",
    pro: "Không giới hạn tài liệu (≤ 10MB/file)",
  },
  {
    feature: "Lưu trữ Mindmap & Lịch sử làm bài",
    free: "10 mindmap • 10 lịch sử",
    byok: "10 mindmap • 10 lịch sử",
    pro: "100 lịch sử làm bài • mở rộng lưu trữ",
  },
  {
    feature: "Xử lý AI ưu tiên & Huy hiệu Pro",
    free: false,
    byok: false,
    pro: "Ưu tiên xử lý + Pro Supporter",
  },
] as const;

const GUIDE_STEPS = [
  {
    number: "01",
    title: "Lấy link mời cá nhân trong QuizKen",
    desc: "Mở app QuizKen qua nút Lấy link mời, đăng nhập Google để lấy đường dẫn dạng https://app.quizken.com/?ref=<CODE>.",
  },
  {
    number: "02",
    title: "Gửi cho bạn học hoặc đồng nghiệp",
    desc: "Bạn mới truy cập link của bạn và đăng nhập bằng tài khoản Google (tài khoản tạo mới trong vòng 24 giờ, chưa từng nhận thưởng mời trước đó).",
  },
  {
    number: "03",
    title: "Cả hai nhận ngay +14 ngày Pro",
    desc: "Hệ thống cộng ngay +14 ngày QuizKen Pro (subscription_tier = 'premium') cho cả người mời và người được mời. Mời tối đa 3 bạn để nhận đủ 42 ngày.",
  },
] as const;

const ELIGIBILITY_RULES = [
  "Áp dụng 2 chiều (Give & Get): cả người mời và người được mời đều nhận +14 ngày QuizKen Pro.",
  "Người được mời phải là tài khoản mới tạo trong vòng 24 giờ, đăng nhập bằng Google và chưa từng nhận thưởng referral trước đó.",
  "Không chấp nhận tự mời chính mình (no self-referral).",
  "Mỗi người mời được nhận thưởng tối đa 3 bạn bè hợp lệ = 42 ngày (6 tuần) Pro miễn phí, cộng dồn lên thời hạn Pro hiện có.",
  "Không cần nhập thẻ tín dụng, không tự động gia hạn. Khi hết hạn Pro, tài khoản tự động quay về gói Free (dữ liệu của bạn vẫn được giữ nguyên).",
  "Quota hàng ngày của gói Free được làm mới vào lúc 00:00 giờ Việt Nam (UTC+7); mỗi đề tối đa 30 câu và tệp tải lên tối đa 10MB (hoặc 4 ảnh).",
] as const;

const REFERRAL_FAQS = [
  {
    question: "Làm sao để nhận 14 đến 42 ngày QuizKen Pro miễn phí?",
    answer:
      "Bạn chỉ cần mở QuizKen, lấy link mời cá nhân dạng https://app.quizken.com/?ref=<CODE> và gửi cho bạn bè mới. Khi một người bạn đủ điều kiện (tài khoản tạo trong vòng 24 giờ, chưa từng nhận thưởng giới thiệu) đăng nhập bằng Google qua link đó, cả bạn và người bạn ấy lập tức được cộng +14 ngày QuizKen Pro. Mời tối đa 3 bạn sẽ nhận đủ 42 ngày (6 tuần) Pro miễn phí.",
  },
  {
    question: "Người được mời có nhận được +14 ngày Pro không hay chỉ người mời?",
    answer:
      "Cả hai đều nhận thưởng theo cơ chế Give & Get 2 chiều. Ngay khi bạn mới đăng nhập Google hợp lệ qua link giới thiệu, cả người mời và người được mời đều được cộng ngay +14 ngày QuizKen Pro.",
  },
  {
    question: "QuizKen Pro miễn phí qua link mời có cần thẻ hoặc tự động gia hạn trừ tiền không?",
    answer:
      "Không. Chương trình PRO TRIAL PASS hoàn toàn không yêu cầu thẻ tín dụng và không có cơ chế tự gia hạn trừ tiền. Khi hết 14–42 ngày Pro, tài khoản tự động quay về gói Free.",
  },
  {
    question: "QuizKen Pro khác gì so với gói Free và chế độ tự gắn Gemini Key (BYOK)?",
    answer:
      "Chế độ BYOK mở khóa không giới hạn 6 tác vụ Gemini (quiz, file_quiz, explanation, quick_add, check_content, mindmap) nhưng vẫn giữ nguyên giới hạn Free cho web_search (3/ngày), chat (10/ngày) và lưu trữ (20 đề, 3 tài liệu Knowledge Base, 10 mindmap, 10 lịch sử). Trong khi đó, QuizKen Pro mở khóa không giới hạn cả 6 tác vụ AI lẫn chat Quít Quít, tăng web_search lên 10/ngày, mở rộng lưu trữ lên 100+ đề thi, 100 lịch sử làm bài và Knowledge Base không giới hạn tài liệu (≤ 10MB/file).",
  },
  {
    question: "Nếu tài khoản của tôi đang còn hạn Pro thì ngày thưởng có bị ghi đè không?",
    answer:
      "Không bị ghi đè. Mỗi lượt mời hợp lệ sẽ cộng dồn +14 ngày vào ngày hết hạn Pro hiện tại của bạn (tối đa 3 lượt nhận thưởng = +42 ngày từ chương trình giới thiệu).",
  },
] as const;

function renderCellValue(val: string | boolean) {
  if (val === false) {
    return (
      <span className="inline-flex items-center gap-1 text-muted-foreground/70">
        <X className="h-4 w-4" />
        <span>Chưa hỗ trợ</span>
      </span>
    );
  }
  return <span>{val}</span>;
}

export default function ProMienPhiPage() {
  const lpInviteUrl = buildReferralAppUrl({
    placement: "referral_lp",
    campaign: "pro_42_days_lp",
  });

  const faqsForSchema = REFERRAL_FAQS.map((item) => ({
    question: item.question,
    answer: item.answer,
  }));

  return (
    <>
      <JsonLd
        data={[
          webPageSchema(
            "Nhận 14–42 Ngày QuizKen Pro Miễn Phí (PRO TRIAL PASS)",
            "Mời bạn học dùng QuizKen để cả hai cùng nhận ngay +14 ngày QuizKen Pro miễn phí, tối đa 42 ngày (6 tuần) 0đ không cần thẻ.",
            "/pro-mien-phi",
          ),
          breadcrumbSchema([
            { name: "Trang chủ", path: "/" },
            { name: "Nhận QuizKen Pro Miễn Phí", path: "/pro-mien-phi" },
          ]),
          faqSchema(faqsForSchema),
        ]}
      />

      <div className="bg-background">
        {/* Hero with perforated PRO TRIAL PASS voucher */}
        <section className="py-12 sm:py-20">
          <Container className="max-w-5xl">
            <div className="mx-auto max-w-3xl text-center space-y-5">
              <Badge className="bg-primary/12 text-primary">
                <Ticket className="h-3.5 w-3.5" />
                <span>PRO TRIAL PASS • CHƯƠNG TRÌNH GIVE &amp; GET 2 CHIỀU</span>
              </Badge>

              <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-[1.12]">
                Nhận Ngay{" "}
                <span className="text-primary">14–42 Ngày QuizKen Pro</span>{" "}
                Hoàn Toàn Miễn Phí
              </h1>

              <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Chia sẻ link mời cá nhân cho bạn học mới. Khi bạn ấy đăng nhập
                Google, cả hai lập tức được cộng{" "}
                <strong className="font-semibold text-foreground">
                  +14 ngày QuizKen Pro
                </strong>
                . Tối đa 3 bạn ={" "}
                <strong className="font-semibold text-foreground">
                  42 ngày (6 tuần) Pro 0đ
                </strong>{" "}
                — không cần thẻ, không tự gia hạn.
              </p>
            </div>

            {/* Perforated Voucher Visual */}
            <div className="mt-10 relative overflow-hidden rounded-2xl border border-primary/30 bg-card/90 shadow-none">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="p-6 sm:p-8 lg:col-span-8 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-primary/12 px-2.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-primary">
                      <Gift className="h-3.5 w-3.5" />
                      <span>VÉ TRẢI NGHIỆM PRO 0Đ</span>
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">
                      Tối đa 3 lượt mời • Cộng dồn hạn dùng
                    </span>
                  </div>

                  <div>
                    <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
                      Mở khóa toàn bộ giới hạn AI &amp; Lưu trữ Pro
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Không giới hạn tạo quiz, file_quiz, mindmap, giải thích AI,
                      Co-Editor và chat Quít Quít; nâng web_search lên 10/ngày và
                      lưu 100+ đề thi cùng Knowledge Base không giới hạn tài liệu.
                    </p>
                  </div>

                  <div className="rounded-xl bg-foreground/[0.04] px-4 py-3 text-xs text-muted-foreground dark:bg-foreground/[0.06]">
                    Định dạng link mời cá nhân của bạn:{" "}
                    <code className="font-mono font-semibold text-foreground">
                      https://app.quizken.com/?ref=&lt;CODE&gt;
                    </code>
                  </div>
                </div>

                {/* Perforated divider (vertical on lg, horizontal on mobile) */}
                <div className="relative flex items-center justify-center lg:col-span-1">
                  <div className="h-px w-full border-t-2 border-dashed border-border/80 lg:h-full lg:w-px lg:border-l-2 lg:border-t-0" />
                  <span
                    aria-hidden="true"
                    className="absolute -left-3 h-6 w-6 rounded-full border border-border/70 bg-background lg:-top-3 lg:left-1/2 lg:-translate-x-1/2"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -right-3 h-6 w-6 rounded-full border border-border/70 bg-background lg:-bottom-3 lg:right-auto lg:left-1/2 lg:-translate-x-1/2"
                  />
                </div>

                <div className="flex flex-col justify-between gap-4 bg-primary/[0.05] p-6 sm:p-8 lg:col-span-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Quyền lợi tối đa
                    </p>
                    <p className="mt-1 font-heading text-4xl font-bold text-foreground">
                      42 ngày
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      = 3 bạn × 14 ngày / lượt
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <TrackedAppButton
                      href={lpInviteUrl}
                      placement="referral_lp"
                      campaign="pro_42_days_lp"
                      trackingLabel="Lấy link mời ngay (Hero LP)"
                      variant="primary"
                      size="lg"
                      className="h-11 w-full rounded-xl border-0 shadow-none font-bold"
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>Lấy link mời ngay</span>
                    </TrackedAppButton>
                    <Button
                      href="#bang-so-sanh"
                      variant="secondary"
                      size="md"
                      className="h-10 w-full rounded-xl border-0 shadow-none"
                    >
                      <span>So sánh Free • BYOK • Pro</span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 3 Milestone Cards */}
        <section className="py-10 sm:py-14">
          <Container className="max-w-5xl">
            <div className="mb-8 text-center space-y-2">
              <Badge>
                <Users className="h-3.5 w-3.5 text-primary" />
                <span>3 Cột Mốc Thưởng Give &amp; Get</span>
              </Badge>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Mời Càng Đúng Bạn — Cộng Dồn Tới 6 Tuần Pro
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {MILESTONES.map((item) => (
                <div
                  key={item.step}
                  className="flex flex-col justify-between rounded-2xl border border-border/70 bg-card/85 p-6 shadow-none"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {item.step}
                      </span>
                      <span className="rounded-lg bg-primary/12 px-2.5 py-1 font-heading text-xs font-bold text-primary">
                        {item.days}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-foreground">
                      {item.subtitle}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 3-Column Comparison Table: Free vs BYOK vs Pro */}
        <section id="bang-so-sanh" className="scroll-mt-24 py-12 sm:py-16">
          <Container className="max-w-5xl">
            <div className="rounded-2xl border border-border/70 bg-card/85 p-6 shadow-none sm:p-8">
              <div className="space-y-2">
                <Badge>
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  <span>Số Liệu Minh Bạch • Reset 00:00 (UTC+7)</span>
                </Badge>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  So Sánh Chi Tiết: Free vs BYOK vs QuizKen Pro (14–42 Ngày 0đ)
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  BYOK (gắn Gemini API Key cá nhân) mở khóa 6 tác vụ Gemini cốt
                  lõi, còn{" "}
                  <strong className="font-semibold text-foreground">
                    QuizKen Pro
                  </strong>{" "}
                  mở rộng toàn diện cả chat, tìm kiếm web (10/ngày) và dung lượng
                  lưu trữ.
                </p>
              </div>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border/70 text-xs uppercase tracking-wide text-muted-foreground">
                      <th className="py-3 pr-4 font-semibold">
                        Tính năng / Hạn mức
                      </th>
                      <th className="py-3 pr-4 font-semibold">Gói Free</th>
                      <th className="py-3 pr-4 font-semibold">
                        BYOK (Gemini Key riêng)
                      </th>
                      <th className="py-3 font-semibold text-primary">
                        QuizKen Pro (14–42 ngày free)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.feature}>
                        <td className="py-3 pr-4 font-medium text-foreground">
                          {row.feature}
                        </td>
                        <td className="py-3 pr-4 text-muted-foreground">
                          {renderCellValue(row.free)}
                        </td>
                        <td className="py-3 pr-4 text-foreground/85">
                          {renderCellValue(row.byok)}
                        </td>
                        <td className="py-3 font-semibold text-primary">
                          <span className="inline-flex items-center gap-1.5">
                            <Check className="h-4 w-4 shrink-0" />
                            <span>{renderCellValue(row.pro)}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-4 text-xs text-muted-foreground">
                Ghi chú: Gói Free hỗ trợ tối đa 30 câu hỏi/đề và tệp tải lên tối
                đa 10MB (hoặc tối đa 4 ảnh).
              </p>
            </div>
          </Container>
        </section>

        {/* 3-Step Guide + Eligibility Rules */}
        <section className="py-10 sm:py-14">
          <Container className="max-w-5xl space-y-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {GUIDE_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-border/70 bg-card/85 p-6 shadow-none space-y-3"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/12 font-heading text-sm font-bold text-primary">
                    {step.number}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-border/70 bg-card/85 p-6 shadow-none sm:p-8">
              <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                Điều Kiện Hợp Lệ &amp; Nguyên Tắc Minh Bạch
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ELIGIBILITY_RULES.map((rule) => (
                  <li
                    key={rule}
                    className="flex items-start gap-2.5 rounded-xl bg-foreground/[0.04] p-3.5 text-xs leading-relaxed text-foreground/90 sm:text-sm dark:bg-foreground/[0.06]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        {/* FAQ Section */}
        <section className="py-10 sm:py-14">
          <Container className="max-w-4xl space-y-6">
            <div className="text-center space-y-2">
              <Badge>
                <HelpCircle className="h-3.5 w-3.5 text-primary" />
                <span>Câu Hỏi Thường Gặp</span>
              </Badge>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Giải Đáp Về Chương Trình QuizKen Pro 0đ
              </h2>
            </div>

            <div className="space-y-3">
              {REFERRAL_FAQS.map((item) => (
                <div
                  key={item.question}
                  className="rounded-2xl border border-border/70 bg-card/85 p-5 shadow-none sm:p-6 space-y-3"
                >
                  <h3 className="font-heading text-base font-bold text-foreground sm:text-lg">
                    {item.question}
                  </h3>
                  <p className="rounded-xl bg-foreground/[0.04] p-4 text-sm leading-relaxed text-muted-foreground dark:bg-foreground/[0.06]">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Internal Links & Final CTA */}
        <section className="py-10 sm:py-16">
          <Container className="max-w-5xl space-y-6">
            <div className="rounded-2xl border border-border/70 bg-card/85 p-6 shadow-none sm:p-8">
              <h2 className="font-heading text-lg font-bold text-foreground sm:text-xl">
                Đọc Thêm Hướng Dẫn &amp; Tài Nguyên Liên Quan
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Link
                  prefetch={false}
                  href="/blog/cach-nhan-2-tuan-den-42-ngay-quizken-pro-mien-phi"
                  className="group flex items-center justify-between gap-2 rounded-xl bg-foreground/[0.04] p-4 text-sm font-semibold text-foreground transition-colors hover:bg-primary/10 hover:text-primary dark:bg-foreground/[0.06]"
                >
                  <span>Hướng dẫn nhận 2 tuần đến 42 ngày QuizKen Pro miễn phí</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  prefetch={false}
                  href="/blog/so-sanh-quizken-free-byok-va-pro-42-ngay-mien-phi"
                  className="group flex items-center justify-between gap-2 rounded-xl bg-foreground/[0.04] p-4 text-sm font-semibold text-foreground transition-colors hover:bg-primary/10 hover:text-primary dark:bg-foreground/[0.06]"
                >
                  <span>So sánh QuizKen Free vs BYOK vs Pro 42 ngày 0đ</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  prefetch={false}
                  href="/howtouse"
                  className="group flex items-center justify-between gap-2 rounded-xl bg-foreground/[0.04] p-4 text-sm font-semibold text-foreground transition-colors hover:bg-primary/10 hover:text-primary dark:bg-foreground/[0.06]"
                >
                  <span>Cẩm nang sử dụng QuizKen AI Studio 3.0 từ A–Z</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  prefetch={false}
                  href="/cong-cu"
                  className="group flex items-center justify-between gap-2 rounded-xl bg-foreground/[0.04] p-4 text-sm font-semibold text-foreground transition-colors hover:bg-primary/10 hover:text-primary dark:bg-foreground/[0.06]"
                >
                  <span>Bộ công cụ học tập &amp; tính điểm miễn phí 100%</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-primary/25 bg-card/90 p-8 text-center shadow-none sm:p-10 space-y-4">
              <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
                Sẵn Sàng Nhận 14–42 Ngày QuizKen Pro Miễn Phí?
              </h2>
              <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Mở hộp thoại lấy link mời ngay trên QuizKen để chia sẻ cho bạn
                bè và mở khóa toàn bộ tính năng Pro trong vài giây.
              </p>
              <div className="pt-2">
                <TrackedAppButton
                  href={lpInviteUrl}
                  placement="referral_lp"
                  campaign="pro_42_days_lp"
                  trackingLabel="Lấy link mời nhận Pro ngay (Bottom LP)"
                  variant="primary"
                  size="lg"
                  className="h-11 rounded-xl border-0 shadow-none font-bold"
                >
                  <Gift className="h-4 w-4" />
                  <span>Lấy link mời nhận Pro ngay</span>
                  <ArrowRight className="h-4 w-4" />
                </TrackedAppButton>
              </div>
            </div>
          </Container>
        </section>
      </div>
    </>
  );
}
