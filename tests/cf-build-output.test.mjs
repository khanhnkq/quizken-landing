import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT_DIR, "out");

function countHtmlFiles(dir) {
  let count = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      count += countHtmlFiles(full);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      count += 1;
    }
  }
  return count;
}

test("static export ./out directory contains all required assets, metadata, and >= 477 HTML pages", () => {
  assert.equal(
    existsSync(OUT_DIR),
    true,
    "./out directory not found — run `npm run build` before verifying build output",
  );

  for (const requiredFile of [
    "index.html",
    "404.html",
    "sitemap.xml",
    "robots.txt",
    "_headers",
    "_redirects",
    "blog/rss.xml",
  ]) {
    assert.equal(
      existsSync(path.join(OUT_DIR, requiredFile)),
      true,
      `missing required static export file: out/${requiredFile}`,
    );
  }

  assert.equal(
    existsSync(path.join(OUT_DIR, "blog.html")),
    true,
    "out/blog.html must be emitted by Next.js App Router",
  );
  assert.equal(
    existsSync(path.join(OUT_DIR, "blog/index.html")),
    false,
    "stale out/blog/index.html must not coexist with out/blog.html",
  );

  const sitemap = readFileSync(path.join(OUT_DIR, "sitemap.xml"), "utf8");
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(sitemap, /<urlset\b/);
  assert.match(sitemap, /\/blog<\/loc>/);
  assert.match(sitemap, /\/privacy<\/loc>/);
  assert.doesNotMatch(
    sitemap,
    /__fallback/,
    "sitemap.xml must never contain the offline __fallback placeholder slug",
  );

  const fallbackPath = path.join(OUT_DIR, "kho-de", "__fallback.html");
  if (existsSync(fallbackPath)) {
    const fallbackHtml = readFileSync(fallbackPath, "utf8");
    assert.match(
      fallbackHtml,
      /<meta name="robots" content="noindex,\s*nofollow"\s*\/?>/i,
      "offline __fallback page must be marked noindex, nofollow",
    );
    assert.doesNotMatch(
      fallbackHtml,
      /\| QuizKen \| QuizKen/,
      "offline __fallback title must not duplicate the brand suffix",
    );
    assert.doesNotMatch(
      fallbackHtml,
      /<title>Kho Đề Thi Trắc Nghiệm Cộng Đồng Có Đáp Án Miễn Phí/,
      "offline __fallback title must be distinct from the main /kho-de page title",
    );
  }

  const robots = readFileSync(path.join(OUT_DIR, "robots.txt"), "utf8");
  assert.match(robots, /Sitemap: https:\/\/.+\/sitemap\.xml/);

  const htmlCount = countHtmlFiles(OUT_DIR);
  assert.ok(
    htmlCount >= 477,
    `expected at least 477 exported HTML pages (baseline), got ${htmlCount}`,
  );
});
