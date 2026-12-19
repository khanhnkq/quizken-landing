import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  formatVietnameseDate,
  formatVietnamUtc7DateTime,
  normalizeIsoDate,
} from "../src/lib/formatDate.ts";

const root = new URL("../", import.meta.url);
const read = (relativePath) =>
  readFileSync(new URL(relativePath, root), "utf8");

test("formatVietnameseDate formats YYYY-MM-DD deterministically in long and short Vietnamese styles", () => {
  assert.equal(formatVietnameseDate("2026-12-01", "long"), "1 tháng 12, 2026");
  assert.equal(formatVietnameseDate("2026-12-01"), "1 tháng 12, 2026");
  assert.equal(formatVietnameseDate("2026-12-19", "short"), "19 thg 12, 2026");
  assert.equal(formatVietnameseDate("2026-01-05", "short"), "5 thg 1, 2026");
});

test("formatVietnameseDate parses ISO timestamps with timezone offsets stably in UTC", () => {
  assert.equal(
    formatVietnameseDate("2026-12-01T23:30:00Z", "long"),
    "1 tháng 12, 2026",
  );
  assert.equal(
    formatVietnameseDate("2026-12-01T23:30:00+07:00", "long"),
    "1 tháng 12, 2026",
  );
  assert.equal(
    formatVietnameseDate("2026-12-01T01:00:00+07:00", "short"),
    "30 thg 11, 2026",
  );
  assert.equal(
    formatVietnameseDate("2026-07-04T00:00:00.000Z", "short"),
    "4 thg 7, 2026",
  );
});

test("formatVietnameseDate handles malformed, impossible calendar, and empty inputs safely", () => {
  assert.equal(formatVietnameseDate("", "long"), "");
  assert.equal(formatVietnameseDate("   ", "short"), "");
  assert.equal(formatVietnameseDate(null, "long"), "");
  assert.equal(formatVietnameseDate(undefined, "short"), "");
  assert.equal(formatVietnameseDate("not-a-date", "long"), "not-a-date");
  assert.equal(formatVietnameseDate("2026-02-30", "long"), "2026-02-30");
});

test("normalizeIsoDate converts gray-matter Date objects to UTC YYYY-MM-DD strings", () => {
  assert.equal(normalizeIsoDate(new Date("2026-12-01T00:00:00.000Z")), "2026-12-01");
  assert.equal(normalizeIsoDate("2026-12-19"), "2026-12-19");
  assert.equal(normalizeIsoDate(new Date("invalid")), undefined);
  assert.equal(normalizeIsoDate(""), undefined);
  assert.equal(normalizeIsoDate(undefined), undefined);
});

test("formatVietnamUtc7DateTime formats unix timestamps deterministically without ICU", () => {
  assert.equal(formatVietnamUtc7DateTime(0), "07:00:00 01/01/1970");
  assert.equal(formatVietnamUtc7DateTime(1700000000), "05:13:20 15/11/2023");
  assert.equal(formatVietnamUtc7DateTime(Number.NaN), "Không hợp lệ");
  assert.equal(formatVietnamUtc7DateTime(Number.POSITIVE_INFINITY), "Không hợp lệ");
});

test("blog and JWT tool components avoid ICU toLocaleDateString / Intl.DateTimeFormat hydration mismatches", () => {
  const checkedFiles = [
    "src/components/blog/FeaturedPost.tsx",
    "src/components/blog/ArticleCard.tsx",
    "src/components/blog/RelatedPosts.tsx",
    "src/app/blog/[slug]/page.tsx",
    "src/components/tools/JwtBase64UrlTool.tsx",
  ];

  for (const file of checkedFiles) {
    const source = read(file);
    assert.doesNotMatch(
      source,
      /toLocaleDateString|Intl\.DateTimeFormat/,
      `${file} must not rely on Node/browser ICU date formatting`,
    );
  }
});
