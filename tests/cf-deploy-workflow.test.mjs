import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const WORKFLOW_PATH = ".github/workflows/deploy-cloudflare.yml";

const exists = (relativePath) => existsSync(new URL(relativePath, root));
const read = (relativePath) => readFileSync(new URL(relativePath, root), "utf8");

test("Cloudflare auto-deploy workflow exists with valid triggers, permissions, and concurrency", () => {
  assert.equal(exists(WORKFLOW_PATH), true, `${WORKFLOW_PATH} must exist`);
  const source = read(WORKFLOW_PATH);

  assert.doesNotMatch(source, /\t/, "YAML workflow must use spaces, never tabs");

  assert.match(source, /^on:\s*$/m, "workflow must define top-level triggers");
  assert.match(
    source,
    /push:\s*\n\s+branches:\s*(?:\[\s*["']?main["']?\s*\]|\n\s+-\s*["']?main["']?)/,
    "workflow must trigger on push to main",
  );
  assert.match(source, /^\s+workflow_dispatch:\s*$/m, "workflow must support manual workflow_dispatch");
  assert.match(
    source,
    /schedule:\s*\n\s+-\s+cron:\s*["']0 21 \* \* \*["']/,
    "workflow must schedule a daily rebuild at 0 21 * * * UTC (04:00 ICT)",
  );

  assert.match(
    source,
    /^permissions:\s*\n\s+contents:\s*read\s*$/m,
    "workflow must declare least-privilege permissions: contents: read",
  );
  assert.doesNotMatch(
    source,
    /^\s+[a-z-]+:\s*write\b/m,
    "workflow must not request any write permissions",
  );

  assert.match(
    source,
    /^concurrency:\s*\n\s+group:\s*["']?deploy-cloudflare-workers["']?\s*\n\s+cancel-in-progress:\s*false\s*$/m,
    "workflow must serialize production deploys with cancel-in-progress: false",
  );
});

test("Cloudflare auto-deploy workflow configures build-and-deploy job with pre-build, build, post-build, deploy, and smoke stages in order", () => {
  assert.equal(exists(WORKFLOW_PATH), true, `${WORKFLOW_PATH} must exist`);
  const source = read(WORKFLOW_PATH);

  const jobsBlock = source.split(/^jobs:\s*$/m)[1] ?? "";
  assert.ok(jobsBlock.length > 0, "workflow must define a top-level jobs: section");
  const jobMatches = [...jobsBlock.matchAll(/^  ([a-z0-9-]+):\s*$/gm)].map(([, name]) => name);
  assert.deepEqual(
    jobMatches,
    ["build-and-deploy"],
    "workflow must define a single clean build-and-deploy job",
  );

  assert.match(source, /^\s+runs-on:\s*ubuntu-latest\s*$/m);
  assert.match(source, /^\s+timeout-minutes:\s*15\s*$/m);
  assert.match(source, /uses:\s*actions\/checkout@v4\b/);
  assert.match(source, /uses:\s*actions\/setup-node@v4\b/);
  assert.match(source, /node-version:\s*["']24["']/);
  assert.match(source, /cache:\s*["']npm["']/);
  assert.match(source, /\bnpm ci\b/);

  const orderedGates = [
    { label: "npm ci", pattern: /\bnpm ci\b/ },
    { label: "TypeScript check", pattern: /\bnpx tsc --noEmit\b/ },
    { label: "ESLint", pattern: /\bnpm run lint\b/ },
    { label: "Link prefetch check", pattern: /\bnpm run check:link-prefetch\b/ },
    { label: "Unit tests", pattern: /\bnpm test\b/ },
    { label: "Secret fail-fast check", pattern: /CLOUDFLARE_API_TOKEN[\s\S]*?NEXT_PUBLIC_SUPABASE_ANON_KEY/ },
    { label: "Production static export build", pattern: /REQUIRE_SUPABASE_STATIC_EXPORT=1\s+npm run build/ },
    { label: "Post-build output test", pattern: /\bnpm run test:build-output\b/ },
    { label: "Fallback HTML absence check", pattern: /out\/kho-de\/__fallback\.html/ },
    { label: "Sitemap fallback absence check", pattern: /__fallback[\s\S]*?out\/sitemap\.xml|out\/sitemap\.xml[\s\S]*?__fallback/ },
    { label: "Cloudflare Workers deploy", pattern: /\bnpx wrangler deploy\b/ },
    { label: "Live smoke check", pattern: /https:\/\/www\.quizken\.com\/sitemap\.xml/ },
  ];

  let prevIndex = -1;
  for (const gate of orderedGates) {
    const match = source.match(gate.pattern);
    assert.ok(match && typeof match.index === "number", `workflow missing required step: ${gate.label}`);
    assert.ok(
      match.index > prevIndex,
      `workflow step "${gate.label}" must appear after the preceding gate`,
    );
    prevIndex = match.index;
  }
});

test("Cloudflare auto-deploy workflow maps build/deploy env vars safely and verifies live smoke response", () => {
  assert.equal(exists(WORKFLOW_PATH), true, `${WORKFLOW_PATH} must exist`);
  const source = read(WORKFLOW_PATH);

  for (const secretName of [
    "CLOUDFLARE_API_TOKEN",
    "CLOUDFLARE_ACCOUNT_ID",
    "NEXT_PUBLIC_SUPABASE_URL",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  ]) {
    assert.ok(
      source.includes(`${secretName}: \${{ secrets.${secretName} }}`),
      `workflow must map ${secretName} from secrets.${secretName}`,
    );
  }

  assert.match(source, /NEXT_PUBLIC_SITE_URL:\s*["']https:\/\/www\.quizken\.com["']/);
  assert.match(source, /NEXT_PUBLIC_APP_URL:\s*["']https:\/\/app\.quizken\.com["']/);
  assert.match(
    source,
    /NEXT_PUBLIC_GA_MEASUREMENT_ID:\s*\$\{\{\s*(?:vars|secrets)\.NEXT_PUBLIC_GA_MEASUREMENT_ID/,
  );
  assert.match(
    source,
    /NEXT_PUBLIC_CLARITY_ID:\s*\$\{\{\s*(?:vars|secrets)\.NEXT_PUBLIC_CLARITY_ID/,
  );

  assert.match(source, /curl\s+-sfI\b/);
  assert.match(source, /https:\/\/www\.quizken\.com\//);
  assert.match(source, /https:\/\/www\.quizken\.com\/sitemap\.xml/);
  assert.match(source, /200/);
  assert.match(source, /x-vercel-cache/i);

  const runBlocks = [...source.matchAll(/run:\s*(?:\|\s*\n((?:[ \t]+.*\n?)*)|(.+))/g)].map(
    (m) => m[1] ?? m[2] ?? "",
  );
  assert.ok(runBlocks.length > 0, "workflow must have run commands");
  for (const block of runBlocks) {
    assert.doesNotMatch(
      block,
      /\$\{\{\s*secrets\./,
      "run blocks must not interpolate ${{ secrets.* }} directly in shell scripts; pass via env:",
    );
    assert.doesNotMatch(
      block,
      /\b(?:echo|printf)\b[^\n]*\$(?:\{)?(?:CLOUDFLARE_API_TOKEN|CLOUDFLARE_ACCOUNT_ID|NEXT_PUBLIC_SUPABASE_URL|NEXT_PUBLIC_SUPABASE_ANON_KEY)\b/,
      "run blocks must never echo secret values",
    );
  }
});

test("Cloudflare deploy workflow and wrangler.jsonc contain zero hardcoded secrets or tokens", () => {
  assert.equal(exists(WORKFLOW_PATH), true, `${WORKFLOW_PATH} must exist`);
  const workflow = read(WORKFLOW_PATH);
  const wrangler = read("wrangler.jsonc");

  for (const [label, content] of [
    [WORKFLOW_PATH, workflow],
    ["wrangler.jsonc", wrangler],
  ]) {
    assert.doesNotMatch(
      content,
      /eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/,
      `${label} must not contain hardcoded JWT tokens`,
    );
    assert.doesNotMatch(
      content,
      /https:\/\/[a-z0-9-]+\.supabase\.co/i,
      `${label} must not hardcode a Supabase project URL`,
    );
    assert.doesNotMatch(
      content,
      /sb_(?:publishable|secret)_[A-Za-z0-9_-]+/,
      `${label} must not hardcode Supabase API keys`,
    );
    assert.doesNotMatch(
      content,
      /cfat_[A-Za-z0-9_-]+/,
      `${label} must not hardcode Cloudflare API tokens`,
    );
  }
});

test("package.json runs cf-deploy-workflow test in pre-build npm test and keeps build-output test separate", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.match(pkg.scripts?.test ?? "", /tests\/cf-deploy-workflow\.test\.mjs/);
  assert.doesNotMatch(pkg.scripts?.test ?? "", /tests\/cf-build-output\.test\.mjs/);
  assert.match(pkg.scripts?.["test:build-output"] ?? "", /tests\/cf-build-output\.test\.mjs/);
});
