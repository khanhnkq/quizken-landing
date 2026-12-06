"use client";

import { useEffect, useSyncExternalStore, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, BookOpenText, Sparkles, X } from "lucide-react";
import {
  DOCCLEANER_CHROME_STORE_URL,
  trackConversionClick,
} from "@/lib/conversion";
import {
  dismissDocCleanerPopupFor24h,
  isDocCleanerPriorityPath,
  isDocCleanerSuppressedPath,
  recordLandingPromoSlot,
  useIsDocCleanerPopupDismissed,
  useIsGlobalConversionPopupOpen,
  useIsPromoPopupDismissed,
  useLandingPromoSlot,
} from "@/lib/conversionState";

const DOC_CLEANER_CAMPAIGN = "doccleaner_extension";

function subscribeViewport(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getDesktopViewportSnapshot(): boolean {
  return typeof window !== "undefined" && window.innerWidth >= 1024;
}

function getServerViewportSnapshot(): boolean {
  return false;
}

export function DocCleanerCornerPopup() {
  const pathname = usePathname() || "/";
  const dismissed = useIsDocCleanerPopupDismissed();
  const globalDismissed = useIsPromoPopupDismissed();
  const globalOpen = useIsGlobalConversionPopupOpen();
  const slot = useLandingPromoSlot(pathname, globalDismissed, dismissed);
  const isDesktop = useSyncExternalStore(
    subscribeViewport,
    getDesktopViewportSnapshot,
    getServerViewportSnapshot,
  );
  const [visible, setVisible] = useState(false);
  const priorityPath = isDocCleanerPriorityPath(pathname);
  const suppressedPath = isDocCleanerSuppressedPath(pathname);

  useEffect(() => {
    if (!isDesktop || dismissed || globalOpen || suppressedPath || slot !== "doccleaner") {
      return;
    }

    const startedAt = Date.now();
    const delay = priorityPath ? 5_000 : 10_000;
    const scrollThreshold = priorityPath ? 0.15 : 0.25;
    let triggered = false;
    const maybeShow = () => {
      if (triggered) return;
      const root = document.documentElement;
      const maxScroll = root.scrollHeight - window.innerHeight;
      const depth = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      if (Date.now() - startedAt >= delay || depth >= scrollThreshold) {
        triggered = true;
        setVisible(true);
      }
    };
    const timer = window.setTimeout(maybeShow, delay);
    window.addEventListener("scroll", maybeShow, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", maybeShow);
    };
  }, [dismissed, globalOpen, isDesktop, pathname, priorityPath, slot, suppressedPath]);

  useEffect(() => {
    if (visible) recordLandingPromoSlot("doccleaner");
  }, [visible]);

  const handleDismiss = () => {
    dismissDocCleanerPopupFor24h();
    setVisible(false);
  };

  const handleCtaClick = () => {
    trackConversionClick({
      placement: "doccleaner_corner_popup",
      campaign: DOC_CLEANER_CAMPAIGN,
      targetUrl: DOCCLEANER_CHROME_STORE_URL,
      label: "install_chrome_extension",
    });
    dismissDocCleanerPopupFor24h();
    setVisible(false);
  };

  if (!visible || !isDesktop || dismissed || globalOpen || suppressedPath) {
    return null;
  }

  return (
    <aside
      role="complementary"
      aria-label="Gợi ý tiện ích đọc tài liệu DocCleaner"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Escape") handleDismiss();
      }}
      className="hidden lg:block fixed bottom-5 right-5 z-40 w-[348px] max-w-[calc(100vw-2.5rem)] rounded-2xl border border-border/80 bg-card/95 p-4 text-card-foreground shadow-xl backdrop-blur-xl no-print print:hidden motion-reduce:transition-none"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <BookOpenText className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 pr-5">
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            DocCleaner Reader Mode
          </p>
          <h2 className="mt-1 font-heading text-base font-bold leading-snug">
            Đọc tài liệu tập trung hơn
          </h2>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Đóng gợi ý DocCleaner"
          className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-foreground/[0.08] hover:text-foreground motion-reduce:transition-none"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Reader Mode cho Studocu và tài liệu học tập công khai. Ẩn banner, thanh điều hướng
        gây xao nhãng để đọc gọn gàng và căn chỉnh trang in A4.
      </p>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        Miễn phí, xử lý 100% trong trình duyệt — không tải tài liệu lên máy chủ bên ngoài.
      </p>

      <div className="mt-4 flex items-center gap-2">
        <a
          href={DOCCLEANER_CHROME_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleCtaClick}
          className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-3 font-heading text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 motion-reduce:transition-none"
        >
          Thêm vào Chrome
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <Link
          href="/meo"
          className="inline-flex h-10 shrink-0 items-center rounded-xl px-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground motion-reduce:transition-none"
        >
          Xem thêm mẹo
        </Link>
      </div>
    </aside>
  );
}
