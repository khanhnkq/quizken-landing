import * as React from "react";

const PROMO_DISMISS_KEY = "qk_promo_dismissed_until";
const PROMO_DISMISS_TTL_MS = 24 * 60 * 60 * 1000;
const MOBILE_BAR_DISMISS_KEY = "qk_mobile_bar_dismissed";
const REFERRAL_BAR_DISMISS_KEY = "qk_referral_bar_dismissed_until";
const REFERRAL_BAR_DISMISS_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const DOCCLEANER_DISMISS_KEY = "qk_doccleaner_popup_dismissed_until";
const LANDING_PROMO_SLOT_KEY = "qk_landing_promo_last_slot";

export type LandingPromoSlot = "global" | "doccleaner";

const promoListeners = new Set<() => void>();
const mobileBarListeners = new Set<() => void>();
const referralBarListeners = new Set<() => void>();
const docCleanerListeners = new Set<() => void>();
const globalPopupListeners = new Set<() => void>();
const landingPromoListeners = new Set<() => void>();

let memoryPromoDismissedUntil = 0;
let memoryMobileBarDismissed = false;
let memoryReferralBarDismissedUntil = 0;
let memoryDocCleanerDismissedUntil = 0;
let memoryLastLandingPromoSlot: LandingPromoSlot | null = null;
let activeVisitPromoSlot: LandingPromoSlot | null = null;
let globalConversionPopupOpen = false;

function notify(listeners: Set<() => void>) {
  for (const listener of listeners) listener();
}

function subscribeStorage(
  listeners: Set<() => void>,
  key: string,
  callback: () => void,
): () => void {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === key || event.key === null) callback();
  };
  if (typeof window !== "undefined") window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") window.removeEventListener("storage", onStorage);
  };
}

function getDismissedSnapshot(key: string, memoryUntil: number): boolean {
  if (typeof window === "undefined") return true;
  if (memoryUntil > Date.now()) return true;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return false;
    const until = Number(raw);
    return Number.isFinite(until) && until > Date.now();
  } catch {
    return memoryUntil > Date.now();
  }
}

function getServerDismissedSnapshot(): boolean {
  return true;
}

function subscribePromo(callback: () => void) {
  return subscribeStorage(promoListeners, PROMO_DISMISS_KEY, callback);
}

function getPromoDismissedSnapshot() {
  return getDismissedSnapshot(PROMO_DISMISS_KEY, memoryPromoDismissedUntil);
}

export function useIsPromoPopupDismissed(): boolean {
  return React.useSyncExternalStore(
    subscribePromo,
    getPromoDismissedSnapshot,
    getServerDismissedSnapshot,
  );
}

export function dismissPromoPopupFor24h(): void {
  memoryPromoDismissedUntil = Date.now() + PROMO_DISMISS_TTL_MS;
  try {
    window.localStorage.setItem(PROMO_DISMISS_KEY, String(memoryPromoDismissedUntil));
  } catch {
    // Keep the in-memory expiry when browser storage is unavailable.
  }
  notify(promoListeners);
}

function subscribeMobileBar(callback: () => void) {
  return subscribeStorage(mobileBarListeners, MOBILE_BAR_DISMISS_KEY, callback);
}

function getMobileBarDismissedSnapshot(): boolean {
  if (typeof window === "undefined") return true;
  if (memoryMobileBarDismissed) return true;
  try {
    return window.sessionStorage.getItem(MOBILE_BAR_DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

export function useIsMobileBarDismissed(): boolean {
  return React.useSyncExternalStore(
    subscribeMobileBar,
    getMobileBarDismissedSnapshot,
    getServerDismissedSnapshot,
  );
}

export function dismissMobileBarForSession(): void {
  memoryMobileBarDismissed = true;
  try {
    window.sessionStorage.setItem(MOBILE_BAR_DISMISS_KEY, "1");
  } catch {
    // Keep the in-memory dismissal when browser storage is unavailable.
  }
  notify(mobileBarListeners);
}

function subscribeReferralBar(callback: () => void) {
  return subscribeStorage(referralBarListeners, REFERRAL_BAR_DISMISS_KEY, callback);
}

function getReferralBarDismissedSnapshot() {
  return getDismissedSnapshot(
    REFERRAL_BAR_DISMISS_KEY,
    memoryReferralBarDismissedUntil,
  );
}

export function useIsReferralBarDismissed(): boolean {
  return React.useSyncExternalStore(
    subscribeReferralBar,
    getReferralBarDismissedSnapshot,
    getServerDismissedSnapshot,
  );
}

export function dismissReferralBarFor7d(): void {
  memoryReferralBarDismissedUntil = Date.now() + REFERRAL_BAR_DISMISS_TTL_MS;
  try {
    window.localStorage.setItem(
      REFERRAL_BAR_DISMISS_KEY,
      String(memoryReferralBarDismissedUntil),
    );
  } catch {
    // Keep the in-memory expiry when browser storage is unavailable.
  }
  notify(referralBarListeners);
}

function subscribeDocCleaner(callback: () => void) {
  return subscribeStorage(docCleanerListeners, DOCCLEANER_DISMISS_KEY, callback);
}

function getDocCleanerDismissedSnapshot() {
  return getDismissedSnapshot(
    DOCCLEANER_DISMISS_KEY,
    memoryDocCleanerDismissedUntil,
  );
}

export function useIsDocCleanerPopupDismissed(): boolean {
  return React.useSyncExternalStore(
    subscribeDocCleaner,
    getDocCleanerDismissedSnapshot,
    getServerDismissedSnapshot,
  );
}

export function dismissDocCleanerPopupFor24h(): void {
  memoryDocCleanerDismissedUntil = Date.now() + PROMO_DISMISS_TTL_MS;
  try {
    window.localStorage.setItem(
      DOCCLEANER_DISMISS_KEY,
      String(memoryDocCleanerDismissedUntil),
    );
  } catch {
    // Keep the in-memory expiry when browser storage is unavailable.
  }
  notify(docCleanerListeners);
}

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
  globalDismissed,
  docCleanerDismissed,
  lastSlot,
}: {
  pathname: string;
  globalDismissed: boolean;
  docCleanerDismissed: boolean;
  lastSlot: LandingPromoSlot | null;
}): LandingPromoSlot | null {
  if (isDocCleanerSuppressedPath(pathname)) {
    return globalDismissed ? null : "global";
  }
  if (isDocCleanerPriorityPath(pathname)) {
    return docCleanerDismissed ? null : "doccleaner";
  }
  if (globalDismissed) return docCleanerDismissed ? null : "doccleaner";
  if (docCleanerDismissed) return "global";
  return lastSlot === "global" ? "doccleaner" : "global";
}

export function readLastLandingPromoSlot(): LandingPromoSlot | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(LANDING_PROMO_SLOT_KEY);
    if (value === "global" || value === "doccleaner") {
      memoryLastLandingPromoSlot = value;
      return value;
    }
    return null;
  } catch {
    return memoryLastLandingPromoSlot;
  }
}

export function getLandingPromoSlot(
  pathname: string,
  globalDismissed: boolean,
  docCleanerDismissed: boolean,
): LandingPromoSlot | null {
  if (activeVisitPromoSlot) return null;
  return selectLandingPromoSlot({
    pathname,
    globalDismissed,
    docCleanerDismissed,
    lastSlot: readLastLandingPromoSlot(),
  });
}

export function recordLandingPromoSlot(slot: LandingPromoSlot): void {
  if (activeVisitPromoSlot) return;
  activeVisitPromoSlot = slot;
  memoryLastLandingPromoSlot = slot;
  try {
    window.localStorage.setItem(LANDING_PROMO_SLOT_KEY, slot);
  } catch {
    // The in-memory value still rotates the next popup this visit.
  }
  notify(landingPromoListeners);
}

function subscribeLandingPromo(callback: () => void) {
  return subscribeStorage(landingPromoListeners, LANDING_PROMO_SLOT_KEY, callback);
}

export function useLandingPromoSlot(
  pathname: string,
  globalDismissed: boolean,
  docCleanerDismissed: boolean,
): LandingPromoSlot | null {
  return React.useSyncExternalStore(
    subscribeLandingPromo,
    () => getLandingPromoSlot(pathname, globalDismissed, docCleanerDismissed),
    () => null,
  );
}

function subscribeGlobalPopup(callback: () => void) {
  globalPopupListeners.add(callback);
  return () => globalPopupListeners.delete(callback);
}

export function setGlobalConversionPopupOpen(open: boolean): void {
  if (globalConversionPopupOpen === open) return;
  globalConversionPopupOpen = open;
  notify(globalPopupListeners);
}

export function useIsGlobalConversionPopupOpen(): boolean {
  return React.useSyncExternalStore(
    subscribeGlobalPopup,
    () => globalConversionPopupOpen,
    () => false,
  );
}
