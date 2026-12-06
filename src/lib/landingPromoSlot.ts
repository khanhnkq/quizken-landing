export type LandingPromoSlot = "global" | "doccleaner";

export function isDocCleanerPriorityPath(pathname: string): boolean {
  const path = pathname.toLowerCase();
  if (path === "/meo" || path.startsWith("/meo/")) return true;
  if (path === "/cong-cu" || path.startsWith("/cong-cu/")) return true;
  return path.startsWith("/blog/") &&
    /(studocu|scribd|doccleaner|pdf|tai-lieu|extension|word|docx)/i.test(path);
}

export function isDocCleanerSuppressedPath(pathname: string): boolean {
  const path = pathname.toLowerCase();
  return ["/privacy", "/chinh-sach-bao-mat"].some(
    (route) => path === route || path.startsWith(`${route}/`),
  );
}

export function selectLandingPromoSlot({
  pathname,
  isDesktop,
  globalDismissed,
  docCleanerDismissed,
  lastSlot,
}: {
  pathname: string;
  isDesktop: boolean;
  globalDismissed: boolean;
  docCleanerDismissed: boolean;
  lastSlot: LandingPromoSlot | null;
}): LandingPromoSlot | null {
  if (!isDesktop || isDocCleanerSuppressedPath(pathname)) {
    return globalDismissed ? null : "global";
  }
  if (isDocCleanerPriorityPath(pathname)) {
    return !docCleanerDismissed
      ? "doccleaner"
      : globalDismissed
        ? null
        : "global";
  }
  if (globalDismissed) return docCleanerDismissed ? null : "doccleaner";
  if (docCleanerDismissed) return "global";
  return lastSlot === "global" ? "doccleaner" : "global";
}
