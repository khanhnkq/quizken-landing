"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import {
  buildReferralAppUrl,
  dismissReferralBarFor7d,
  trackConversionClick,
  useIsReferralBarDismissed,
} from "@/lib/conversion";

export function ReferralAnnouncementBar() {
  const pathname = usePathname() || "/";
  const dismissed = useIsReferralBarDismissed();

  if (
    dismissed ||
    pathname === "/pro-mien-phi" ||
    pathname.startsWith("/pro-mien-phi/")
  ) {
    return null;
  }

  const inviteUrl = buildReferralAppUrl({ placement: "announcement_bar" });

  return (
    <div className="no-print print:hidden relative z-40 border-b border-primary/20 bg-primary/10 text-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center sm:justify-start sm:text-left">
          <p className="font-medium leading-snug text-foreground">
            🎁{" "}
            <span className="font-heading font-bold text-primary">
              PRO TRIAL PASS:
            </span>{" "}
            Mời 1 bạn nhận 2 tuần Pro — tối đa 42 ngày miễn phí (không cần thẻ)
          </p>

          <div className="inline-flex shrink-0 items-center gap-2.5">
            <Link
              prefetch={false}
              href="/pro-mien-phi"
              className="font-semibold text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
            >
              Xem chi tiết
            </Link>

            <a
              href={inviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionClick({
                  placement: "announcement_bar",
                  campaign: "pro_42_days",
                  targetUrl: inviteUrl,
                  label: "Lấy link mời",
                })
              }
              className="inline-flex items-center gap-1 rounded-lg bg-primary px-2.5 py-1 font-heading text-[11px] font-bold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <span>Lấy link mời</span>
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={dismissReferralBarFor7d}
          aria-label="Đóng thông báo nhận QuizKen Pro miễn phí"
          className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-foreground/[0.08] hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
