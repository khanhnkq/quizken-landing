import Link from "next/link";
import { ArrowRight, CheckCircle2, Gift, Sparkles, Ticket, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { TrackedAppButton } from "@/components/ui/TrackedAppButton";
import { buildReferralAppUrl } from "@/lib/conversion";

const TIERS = [
  {
    friends: "1 bạn mới",
    reward: "+14 ngày Pro",
    detail: "Mở khóa ngay 2 tuần Pro cho cả 2 người",
  },
  {
    friends: "2 bạn mới",
    reward: "+28 ngày Pro",
    detail: "Cộng dồn 4 tuần học & tạo đề không giới hạn",
  },
  {
    friends: "3 bạn mới",
    reward: "42 ngày Pro",
    detail: "Tối đa 6 tuần Pro 0đ (không cần thẻ tín dụng)",
  },
] as const;

const PRO_HIGHLIGHTS = [
  "Không giới hạn quiz, file_quiz, giải thích AI, Co-Editor, mindmap & chat",
  "Web Search AI tăng từ 3 lên 10 lượt/ngày • Hỗ trợ 10MB/file",
  "Lưu trữ mở rộng: 100+ đề thi, 100 lịch sử làm bài & Knowledge Base không giới hạn",
] as const;

export function ReferralProSection() {
  const inviteUrl = buildReferralAppUrl({ placement: "home_referral_section" });

  return (
    <section id="pro-trial-pass" className="py-16 sm:py-24 bg-background">
      <Container className="max-w-5xl">
        <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/85 shadow-none backdrop-blur-none">
          {/* Top section of the perforated voucher */}
          <div className="p-6 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-primary/12 text-primary">
                    <Ticket className="h-3.5 w-3.5" />
                    <span>PRO TRIAL PASS • GIVE &amp; GET 2 CHIỀU</span>
                  </Badge>
                  <Badge>
                    <Gift className="h-3.5 w-3.5 text-primary" />
                    <span>0đ • Không cần thẻ</span>
                  </Badge>
                </div>

                <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Mời Bạn Học Chung — Nhận{" "}
                  <span className="text-primary">14–42 Ngày QuizKen Pro</span>{" "}
                  Miễn Phí
                </h2>

                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Chia sẻ link mời cá nhân cho bạn bè mới đăng ký trong 24 giờ
                  đầu. Khi bạn ấy đăng nhập bằng Google,{" "}
                  <strong className="font-semibold text-foreground">
                    cả hai cùng nhận ngay +14 ngày QuizKen Pro
                  </strong>{" "}
                  (cộng dồn tối đa 3 bạn = 42 ngày / 6 tuần miễn phí, tự quay về
                  Free khi hết hạn).
                </p>
              </div>

              <div className="shrink-0 rounded-2xl border border-primary/25 bg-primary/[0.06] px-5 py-4 text-left lg:min-w-[210px] lg:text-right">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                  Tối đa mỗi tài khoản
                </p>
                <p className="mt-1 font-heading text-3xl font-bold tracking-tight text-foreground">
                  42 NGÀY
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  6 tuần QuizKen Pro 0đ
                </p>
              </div>
            </div>

            {/* 3-tier progress */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {TIERS.map((tier, index) => (
                <div
                  key={tier.friends}
                  className="rounded-xl border border-border/60 bg-foreground/[0.03] p-4 dark:bg-foreground/[0.05]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                      <Users className="h-3.5 w-3.5 text-primary" />
                      <span>Mốc {index + 1}: {tier.friends}</span>
                    </span>
                    <span className="rounded-md bg-primary/12 px-2 py-0.5 font-heading text-xs font-bold text-primary">
                      {tier.reward}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {tier.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Perforated ticket divider with semicircular side notches */}
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="absolute -left-3 h-6 w-6 rounded-full border border-border/70 bg-background"
            />
            <div className="w-full border-t-2 border-dashed border-border/80" />
            <span
              aria-hidden="true"
              className="absolute -right-3 h-6 w-6 rounded-full border border-border/70 bg-background"
            />
          </div>

          {/* Bottom stub of the voucher */}
          <div className="flex flex-col justify-between gap-6 bg-foreground/[0.02] p-6 sm:p-10 lg:flex-row lg:items-center dark:bg-foreground/[0.03]">
            <ul className="space-y-2">
              {PRO_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-snug text-foreground/90 sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
              <TrackedAppButton
                href={inviteUrl}
                placement="home_referral_section"
                campaign="pro_42_days"
                trackingLabel="Lấy link mời ngay"
                variant="primary"
                size="lg"
                className="h-11 rounded-xl border-0 shadow-none font-bold"
              >
                <Sparkles className="h-4 w-4" />
                <span>Lấy link mời ngay</span>
                <ArrowRight className="h-4 w-4" />
              </TrackedAppButton>

              <Button
                href="/pro-mien-phi"
                variant="secondary"
                size="lg"
                className="h-11 rounded-xl border-0 shadow-none"
              >
                <span>Xem chi tiết quyền lợi Pro</span>
              </Button>
            </div>
          </div>
        </div>

        <p className="mt-3 text-center text-xs text-muted-foreground">
          Không tự gia hạn trừ tiền • Xem đầy đủ điều kiện &amp; bảng so sánh{" "}
          <Link
            prefetch={false}
            href="/pro-mien-phi"
            className="font-semibold text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Free vs BYOK vs Pro tại đây
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
