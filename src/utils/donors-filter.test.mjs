// Regression test: choosing blood type "All" must also turn off the
// "Include Compatible" toggle, otherwise the toggle stays on while disabled
// and the Clear filters button shows with no filter active.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(
  new URL("../pages/DonorsPage.jsx", import.meta.url),
  "utf8",
);

test("selecting blood type All resets includeCompatible", () => {
  const pill = source.match(/<button\s+key=\{bg\}[\s\S]*?<\/button>/);
  assert.ok(pill, "blood type pill button not found");
  assert.match(
    pill[0],
    /bg === "All"\)\s*setIncludeCompatible\(false\)/,
    "includeCompatible is not reset when blood type is set back to All",
  );
});
