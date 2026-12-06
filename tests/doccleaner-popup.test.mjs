import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import {
  isDocCleanerPriorityPath,
  isDocCleanerSuppressedPath,
  selectLandingPromoSlot,
} from "../src/lib/landingPromoSlot.ts";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const sourcePaths = [
  "src/lib/conversion.ts",
  "src/lib/conversionState.ts",
  "src/lib/landingPromoSlot.ts",
  "src/components/ads/GlobalConversionPopup.tsx",
  "src/components/ads/DocCleanerCornerPopup.tsx",
  "src/components/ads/ConversionLayerClient.tsx",
];

test("DocCleaner uses the clean Chrome Web Store URL and secure external links", () => {
  const conversion = read("src/lib/conversion.ts");
  const popup = read("src/components/ads/DocCleanerCornerPopup.tsx");
  assert.match(
    conversion,
    /DOCCLEANER_CHROME_STORE_URL\s*=\s*"https:\/\/chromewebstore\.google\.com\/detail\/doccleaner-better-studocu\/fnhdoegoihnkgggnaiemommemdejhbkb\?hl=vi"/,
  );
  assert.doesNotMatch(conversion, /authuser=0/);
  assert.match(popup, /target="_blank"\s+rel="noopener noreferrer"/);
  assert.match(popup, /tabIndex={0}/);
  assert.match(popup, /event\.key === "Escape"/);
});

test("DocCleaner popup copy stays within the approved Reader Mode messaging", () => {
  const sources = sourcePaths
    .filter((path) => existsSync(new URL(path, root)))
    .map((path) => read(path))
    .join("\n");
  const prohibited = /unblur|bypass|paywall|mở khóa miễn phí|bẻ khóa|lách|xem lậu|\bhack\b/i;
  assert.doesNotMatch(sources, prohibited);
  assert.match(sources, /Reader Mode/);
  const popup = read("src/components/ads/DocCleanerCornerPopup.tsx");
  assert.match(popup, /100% trong trình duyệt/);
  assert.match(popup, /không tải tài liệu lên máy chủ/);
});

test("mobile visitors always retain the GlobalConversionPopup slot", () => {
  for (const pathname of ["/meo", "/cong-cu", "/blog/meo-doc-studocu", "/"]) {
    expectSlot({ pathname, isDesktop: false, lastSlot: "global" }, "global");
    expectSlot(
      { pathname, isDesktop: false, globalDismissed: true, lastSlot: "global" },
      null,
    );
  }
});

test("the /meo page hides its self-link and closes the popup on navigation", () => {
  const popup = read("src/components/ads/DocCleanerCornerPopup.tsx");
  assert.match(popup, /const isMeoPage = pathname === "\/meo" \|\| pathname\.startsWith\("\/meo\/"\)/);
  assert.match(popup, /!\s*isMeoPage\s*\?/);
  assert.match(popup, /onClick=\{\(\) => setVisible\(false\)\}/);
});

test("desktop priority paths prefer DocCleaner and fall back to Global", () => {
  for (const pathname of ["/meo", "/cong-cu", "/blog/doccleaner-studocu"]) {
    expectSlot({ pathname, isDesktop: true }, "doccleaner");
    expectSlot(
      { pathname, isDesktop: true, docCleanerDismissed: true },
      "global",
    );
  }
});

test("desktop privacy routes never select DocCleaner", () => {
  for (const pathname of ["/privacy", "/chinh-sach-bao-mat"]) {
    expectSlot({ pathname, isDesktop: true }, "global");
    expectSlot(
      { pathname, isDesktop: true, globalDismissed: true },
      null,
    );
    assert.equal(isDocCleanerSuppressedPath(pathname), true);
  }
});

test("desktop general paths alternate global and DocCleaner across visits", () => {
  for (const pathname of ["/", "/howtouse", "/blog/on-thi-thpt"]) {
    expectSlot({ pathname, isDesktop: true, lastSlot: null }, "global");
    expectSlot({ pathname, isDesktop: true, lastSlot: "global" }, "doccleaner");
    expectSlot({ pathname, isDesktop: true, lastSlot: "doccleaner" }, "global");
  }
  assert.equal(isDocCleanerPriorityPath("/blog/on-thi-thpt"), false);
});

test("DocCleaner stays desktop-only and coordinates with GlobalConversionPopup", () => {
  const popup = read("src/components/ads/DocCleanerCornerPopup.tsx");
  const globalPopup = read("src/components/ads/GlobalConversionPopup.tsx");
  const state = read("src/lib/conversionState.ts");
  assert.match(popup, /useIsDesktopViewport/);
  assert.match(popup, /hidden lg:block/);
  assert.doesNotMatch(popup, /subscribeViewport|window\.innerWidth/);
  assert.match(state, /window\.innerWidth\s*>=\s*1024/);
  assert.match(globalPopup, /useIsDesktopViewport/);
  assert.match(popup, /useIsGlobalConversionPopupOpen/);
  assert.match(globalPopup, /setGlobalConversionPopupOpen/);
  assert.match(globalPopup, /recordLandingPromoSlot/);
  assert.match(state, /useIsGlobalConversionPopupOpen/);
});

test("privacy routes are suppressed and DocCleaner priority paths are recognized", () => {
  const slot = read("src/lib/landingPromoSlot.ts");
  assert.match(slot, /isDocCleanerSuppressedPath/);
  assert.match(slot, /\/privacy/);
  assert.match(slot, /\/chinh-sach-bao-mat/);
  assert.match(slot, /\/meo/);
  assert.match(slot, /\/cong-cu/);
  assert.match(
    slot,
    /studocu\|scribd\|doccleaner\|pdf\|tai-lieu\|extension\|word\|docx/i,
  );
});

function expectSlot(overrides, expected) {
  assert.equal(
    selectLandingPromoSlot({
      pathname: "/",
      isDesktop: true,
      globalDismissed: false,
      docCleanerDismissed: false,
      lastSlot: null,
      ...overrides,
    }),
    expected,
  );
}
