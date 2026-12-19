import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (relativePath) =>
  readFileSync(new URL(relativePath, root), "utf8");
const exists = (relativePath) => existsSync(new URL(relativePath, root));

function parseJsonc(raw) {
  let result = "";
  let inString = false;
  let escape = false;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    const next = raw[i + 1];

    if (inString) {
      result += ch;
      if (escape) {
        escape = false;
      } else if (ch === "\\") {
        escape = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
      result += ch;
      continue;
    }

    if (ch === "/" && next === "/") {
      while (i < raw.length && raw[i] !== "\n") i++;
      result += "\n";
      continue;
    }

    if (ch === "/" && next === "*") {
      i += 2;
      while (i < raw.length && !(raw[i] === "*" && raw[i + 1] === "/")) i++;
      i += 1;
      continue;
    }

    result += ch;
  }

  return JSON.parse(result.replace(/,\s*([}\]])/g, "$1"));
}

function parseCloudflareHeaders(content) {
  const rules = new Map();
  let currentPath = null;
  const lines = content.split(/\r?\n/);

  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx];
    assert.ok(
      line.length <= 2000,
      `public/_headers line ${idx + 1} exceeds Cloudflare 2,000-char limit (${line.length} chars)`,
    );

    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    if (!/^\s/.test(line)) {
      currentPath = trimmed;
      if (!rules.has(currentPath)) {
        rules.set(currentPath, []);
      }
      continue;
    }

    assert.ok(
      currentPath !== null,
      `public/_headers line ${idx + 1} has header before any path rule`,
    );

    if (trimmed.startsWith("!")) {
      assert.match(
        trimmed,
        /^!\s+[A-Za-z0-9-]+$/,
        `public/_headers line ${idx + 1} detach directive must be "! Header-Name": ${trimmed}`,
      );
      rules.get(currentPath).push({
        type: "detach",
        name: trimmed.slice(1).trim().toLowerCase(),
        raw: trimmed,
      });
    } else {
      const colonIdx = trimmed.indexOf(":");
      assert.ok(
        colonIdx > 0,
        `public/_headers line ${idx + 1} is not a valid "Name: Value" header: ${trimmed}`,
      );
      const name = trimmed.slice(0, colonIdx).trim();
      const value = trimmed.slice(colonIdx + 1).trim();
      assert.ok(value.length > 0, `public/_headers line ${idx + 1} has empty value for ${name}`);
      rules.get(currentPath).push({
        type: "set",
        name: name.toLowerCase(),
        value,
        raw: trimmed,
      });
    }
  }

  return rules;
}

test("next.config.ts enables pure static export with unoptimized images", () => {
  const source = read("next.config.ts");
  assert.match(source, /output:\s*["']export["']/);
  assert.match(source, /unoptimized:\s*true/);
  assert.doesNotMatch(source, /async\s+headers\s*\(/);
  assert.doesNotMatch(source, /async\s+redirects\s*\(/);
});

test("metadata and dynamic routes are configured cleanly for static export", () => {
  const sitemap = read("src/app/sitemap.ts");
  const robots = read("src/app/robots.ts");
  const rss = read("src/app/blog/rss.xml/route.ts");
  const khoDeHub = read("src/app/kho-de/page.tsx");
  const khoDeSlug = read("src/app/kho-de/[slug]/page.tsx");
  const publicQuizzes = read("src/lib/publicQuizzes.ts");

  assert.match(sitemap, /export const dynamic = "force-static";/);
  assert.doesNotMatch(sitemap, /export const revalidate\b/);

  assert.match(robots, /export const dynamic = "force-static";/);
  assert.match(rss, /export const dynamic = "force-static";/);

  assert.doesNotMatch(khoDeHub, /export const revalidate\b/);
  assert.doesNotMatch(khoDeSlug, /export const revalidate\b/);
  assert.match(khoDeSlug, /export const dynamicParams = false;/);
  assert.match(khoDeSlug, /fetchPublicQuizSlugs/);
  assert.doesNotMatch(publicQuizzes, /next:\s*\{\s*revalidate:/);

  assert.equal(
    exists("public/sitemap.xml"),
    false,
    "obsolete public/sitemap.xml must be removed so src/app/sitemap.ts owns /sitemap.xml",
  );
  assert.equal(
    exists("public/blog/index.html"),
    false,
    "obsolete public/blog/index.html must be removed so Next.js /blog.html is not shadowed",
  );
});

test("wrangler.jsonc configures pure Cloudflare Workers Static Assets with production www route and zero Worker script invocations", () => {
  assert.equal(exists("wrangler.jsonc"), true, "wrangler.jsonc must exist");
  const config = parseJsonc(read("wrangler.jsonc"));

  assert.equal(config.name, "quizken-landing");
  assert.match(config.compatibility_date, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(config.main, undefined, "main must be omitted so static hits incur 0 Worker invocations");
  assert.equal(config.route, undefined, "use routes array instead of singular route");
  assert.deepEqual(
    config.routes,
    [
      {
        pattern: "www.quizken.com/*",
        zone_id: "2a1b273cb1c32bbb380d85b596b61736",
      },
    ],
    "wrangler.jsonc must declare the production www.quizken.com/* route with its Cloudflare zone_id",
  );
  assert.equal(config.account_id, undefined, "account_id must not be hardcoded");

  assert.ok(config.assets && typeof config.assets === "object", "assets config is required");
  assert.equal(config.assets.directory, "./out");
  assert.equal(config.assets.html_handling, "drop-trailing-slash");
  assert.equal(config.assets.not_found_handling, "404-page");
  assert.equal(config.assets.run_worker_first, undefined);
});

test("public/_headers defines valid Cloudflare rules preserving all security and cache headers", () => {
  assert.equal(exists("public/_headers"), true, "public/_headers must exist");
  const rules = parseCloudflareHeaders(read("public/_headers"));

  assert.ok(rules.size <= 100, `Cloudflare allows max 100 header rules, found ${rules.size}`);

  const globalEntries = rules.get("/*");
  assert.ok(globalEntries, "public/_headers must define a global /* rule");
  const globalSet = new Map(
    globalEntries.filter((e) => e.type === "set").map((e) => [e.name, e.value]),
  );

  const csp = globalSet.get("content-security-policy");
  assert.ok(csp, "/* must set Content-Security-Policy");
  for (const directive of [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.clarity.ms https://scripts.clarity.ms",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "upgrade-insecure-requests",
  ]) {
    assert.ok(csp.includes(directive), `CSP missing directive: ${directive}`);
  }

  assert.equal(globalSet.get("x-frame-options"), "DENY");
  assert.equal(globalSet.get("x-content-type-options"), "nosniff");
  assert.equal(globalSet.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.equal(
    globalSet.get("permissions-policy"),
    "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  );
  assert.equal(
    globalSet.get("strict-transport-security"),
    "max-age=63072000; includeSubDomains; preload",
  );
  assert.equal(
    globalSet.get("cache-control"),
    "public, max-age=0, must-revalidate",
  );

  for (const immutablePath of [
    "/_next/static/*",
    "/images/*",
    "/image/*",
    "/fonts/*",
  ]) {
    const entries = rules.get(immutablePath);
    assert.ok(entries, `public/_headers must define rule for ${immutablePath}`);
    assert.ok(
      entries.some((e) => e.type === "detach" && e.name === "cache-control"),
      `${immutablePath} must detach inherited Cache-Control to avoid duplicate directives`,
    );
    const cc = entries.find((e) => e.type === "set" && e.name === "cache-control");
    assert.equal(cc?.value, "public, max-age=31536000, immutable");
  }

  const faviconEntries = rules.get("/favicon/*");
  assert.ok(faviconEntries, "public/_headers must define rule for /favicon/*");
  assert.ok(
    faviconEntries.some((e) => e.type === "detach" && e.name === "cache-control"),
  );
  assert.equal(
    faviconEntries.find((e) => e.type === "set" && e.name === "cache-control")?.value,
    "public, max-age=604800, stale-while-revalidate=86400",
  );

  const rssEntries = rules.get("/blog/rss.xml");
  assert.ok(rssEntries, "public/_headers must define rule for /blog/rss.xml");
  assert.ok(
    rssEntries.some((e) => e.type === "detach" && e.name === "cache-control"),
  );
  assert.equal(
    rssEntries.find((e) => e.type === "set" && e.name === "cache-control")?.value,
    "public, max-age=86400, s-maxage=86400",
  );
});

test("public/_redirects preserves permanent privacy alias redirect with valid Cloudflare syntax", () => {
  assert.equal(exists("public/_redirects"), true, "public/_redirects must exist");
  const lines = read("public/_redirects")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));

  const redirectMap = new Map();
  assert.ok(lines.length >= 1, "public/_redirects must define at least one redirect");
  for (const line of lines) {
    assert.ok(line.length <= 1000, `redirect line exceeds 1,000-char limit: ${line}`);
    const parts = line.split(/\s+/);
    assert.ok(parts.length === 2 || parts.length === 3, `invalid redirect syntax: ${line}`);
    const [source, destination, status] = parts;
    assert.notEqual(source, destination, `self-redirect loop detected: ${line}`);
    if (status) {
      assert.match(status, /^(301|302|303|307|308|200)$/);
    }
    redirectMap.set(source, destination);
  }

  for (const [source, destination] of redirectMap.entries()) {
    assert.equal(
      redirectMap.has(destination),
      false,
      `redirect chain/loop detected: ${source} -> ${destination} -> ${redirectMap.get(destination)}`,
    );
  }

  assert.ok(
    lines.includes("/chinh-sach-bao-mat /privacy 308"),
    "public/_redirects must permanently redirect /chinh-sach-bao-mat to /privacy",
  );
  assert.ok(
    lines.includes("/blog/ /blog 308"),
    "public/_redirects must permanently redirect /blog/ to /blog",
  );
  assert.ok(
    lines.includes("/kho-de/ /kho-de 308"),
    "public/_redirects must permanently redirect /kho-de/ to /kho-de",
  );
});

test("package.json exposes Cloudflare preview, deploy, and verification scripts", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.ok(pkg.scripts?.test, "package.json must define a test script");
  assert.ok(pkg.scripts?.["deploy:cf"], "package.json must define a deploy:cf script");
  assert.ok(pkg.scripts?.["preview:cf"], "package.json must define a preview:cf script");
  assert.ok(pkg.scripts?.["verify:cf"], "package.json must define a verify:cf script");
  assert.match(pkg.scripts["deploy:cf"], /wrangler\s+deploy/);
});
