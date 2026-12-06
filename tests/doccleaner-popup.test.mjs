import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const sourcePaths = [
  "src/lib/conversion.ts",
  "src/lib/conversionState.ts",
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
  assert.match(sources, /local/i);
});

test("DocCleaner stays desktop-only and coordinates with GlobalConversionPopup", () => {
  const popup = read("src/components/ads/DocCleanerCornerPopup.tsx");
  const globalPopup = read("src/components/ads/GlobalConversionPopup.tsx");
  const state = read("src/lib/conversionState.ts");
  assert.match(popup, /hidden lg:block/);
  assert.match(popup, /window\.innerWidth\s*>=\s*1024/);
  assert.match(popup, /useIsGlobalConversionPopupOpen/);
  assert.match(globalPopup, /setGlobalConversionPopupOpen/);
  assert.match(globalPopup, /recordLandingPromoSlot/);
  assert.match(state, /useIsGlobalConversionPopupOpen/);
});

test("privacy routes are suppressed and DocCleaner priority paths are recognized", () => {
  const state = read("src/lib/conversionState.ts");
  assert.match(state, /isDocCleanerSuppressedPath/);
  assert.match(state, /\/privacy/);
  assert.match(state, /\/chinh-sach-bao-mat/);
  assert.match(state, /\/meo/);
  assert.match(state, /\/cong-cu/);
  assert.match(
    state,
    /studocu\|scribd\|doccleaner\|pdf\|tai-lieu\|extension\|word\|docx/i,
  );
});
