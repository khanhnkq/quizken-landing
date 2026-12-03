import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (relativePath) =>
  readFileSync(new URL(relativePath, root), "utf8");

const sectionIds = [
  "scope",
  "data-collected",
  "purpose-and-legal-basis",
  "ai-and-byok",
  "sub-processors",
  "cookies-and-storage",
  "retention-and-deletion",
  "security",
  "user-rights",
  "students-and-minors",
  "cross-border",
  "updates-and-contact",
];

test("Vietnamese privacy policy content defines the required sections and providers", () => {
  const contentPath = new URL("../src/lib/content/privacy.ts", import.meta.url);
  assert.equal(existsSync(contentPath), true, "privacy content file should exist");

  const source = read("src/lib/content/privacy.ts");
  assert.match(source, /PRIVACY_POLICY_VERSION\s*=\s*"2026-12-03"/);
  assert.match(source, /PRIVACY_POLICY_EFFECTIVE_DATE\s*=\s*"2026-12-03"/);
  assert.match(source, /SITE\.email/);

  const foundSectionIds = [...source.matchAll(/\bid:\s*"([^"]+)"/g)].map(
    ([, id]) => id,
  );
  assert.deepEqual(foundSectionIds, sectionIds);
  assert.equal(new Set(foundSectionIds).size, 12);
  assert.deepEqual(
    [...source.matchAll(/\bnumber:\s*(\d+)/g)].map(([, number]) => Number(number)),
    Array.from({ length: 12 }, (_, index) => index + 1),
  );

  const highlights = source.match(
    /highlights:\s*\[([\s\S]*?)\]\s+satisfies PrivacyHighlight\[\]/,
  );
  assert.ok(highlights, "content should define the summary highlights");
  assert.equal([...highlights[1].matchAll(/\{\s*title:/g)].length, 4);

  for (const provider of [
    "Supabase",
    "Google OAuth",
    "Gemini",
    "Vercel",
    "Google Analytics",
    "Microsoft Clarity",
    "SePay",
    "Cloudinary",
    "Email Delivery Provider",
  ]) {
    assert.ok(source.includes(provider), `missing provider details: ${provider}`);
  }
  assert.match(source, /ap-southeast-1, Singapore/);
  assert.match(source, /Vercel Analytics và Speed Insights tại app\.quizken\.com/);
  assert.match(source, /Mã giao dịch và trạng thái giao dịch; QuizKen không lưu thông tin thẻ thanh toán/);
  assert.match(source, /danh sách đăng ký bản tin/);
  assert.match(source, /Microsoft Clarity.{0,160}www\.quizken\.com|www\.quizken\.com.{0,160}Microsoft Clarity/s);
  assert.match(source, /khanhnkq@quizken\.com|SITE\.email/);
  assert.doesNotMatch(
    source,
    /Công ty TNHH|Công ty Cổ phần|Mã số thuế|MST:|Company Ltd|Inc\.|Corp\.|\+84-xxx/i,
  );
});

test("privacy route exports metadata, JSON-LD, provider table, and app cross-link", () => {
  const pagePath = new URL("../src/app/privacy/page.tsx", import.meta.url);
  assert.equal(existsSync(pagePath), true, "privacy page should exist");

  const source = read("src/app/privacy/page.tsx");
  const seoSource = read("src/lib/seo.ts");
  assert.match(source, /export const metadata:\s*Metadata\s*=/);
  assert.match(source, /title:\s*"Chính sách bảo mật \| QuizKen"/);
  assert.match(source, /canonical:\s*"\/privacy"/);
  assert.match(source, /<JsonLd\s+data=\{\[pageSchema,\s*breadcrumb\]\}/);
  assert.match(source, /webPageSchema\(/);
  assert.match(source, /breadcrumbSchema\(/);
  assert.match(seoSource, /"@type": "WebPage"/);
  assert.match(seoSource, /"@type": "BreadcrumbList"/);
  assert.match(source, /buildAbsoluteUrl/);
  assert.match(source, /<table\b/);
  assert.match(source, /appLink\("\/privacy"\)/);
  assert.match(source, /href=\{`mailto:\$\{SITE\.email\}`\}/);
  assert.match(source, /PRIVACY_POLICY_EFFECTIVE_DATE/);
  assert.match(source, /PRIVACY_POLICY_VERSION/);
});

test("Vietnamese privacy alias permanently redirects to the canonical route", () => {
  const redirectPath = new URL(
    "../src/app/chinh-sach-bao-mat/page.tsx",
    import.meta.url,
  );
  assert.equal(existsSync(redirectPath), true, "privacy redirect should exist");

  const source = read("src/app/chinh-sach-bao-mat/page.tsx");
  assert.match(source, /from "next\/navigation"/);
  assert.match(source, /permanentRedirect\("\/privacy"\)/);
});

test("footer and sitemap link to the canonical privacy policy", () => {
  const footer = read("src/components/layout/Footer.tsx");
  const sitemap = read("src/app/sitemap.ts");

  assert.match(footer, /title:\s*"Tài nguyên"[\s\S]*?label:\s*"Chính sách bảo mật",\s*href:\s*"\/privacy"/);
  assert.match(footer, /<Link\s+href="\/privacy"[^>]*>\s*Chính sách bảo mật\s*<\/Link>/);
  assert.match(sitemap, /url:\s*`\$\{SITE\.url\}\/privacy`/);
  assert.match(sitemap, /changeFrequency:\s*"yearly"/);
  assert.match(sitemap, /priority:\s*0\.6/);
});
