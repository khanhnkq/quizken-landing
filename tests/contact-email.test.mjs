import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("landing site configuration exposes the current public contact email", () => {
  const siteSource = readFileSync(new URL("../src/lib/site.ts", import.meta.url), "utf8");
  const email = siteSource.match(/^\s*email:\s*"([^"]+)",?$/m)?.[1];

  assert.equal(email, "khanhnkq@quizken.com");
  assert.doesNotMatch(siteSource, /khanhnguyenkim30825@gmail\.com/);
});
