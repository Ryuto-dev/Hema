// Regression test: loading placeholders stay out of the accessibility tree
// and the donor grid announces its busy state (issue #206).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skeletonSrc = readFileSync(path.join(root, "src/components/SkeletonCard.jsx"), "utf8");
const waveSrc = readFileSync(path.join(root, "src/components/WaveBackground.jsx"), "utf8");
const donorsSrc = readFileSync(path.join(root, "src/pages/DonorsPage.jsx"), "utf8");

test("SkeletonCard root is hidden from assistive technology", () => {
  assert.match(skeletonSrc, /<div className="skeleton-card" aria-hidden="true">/);
});

test("WaveBackground roots are decorative and hidden in every variant", () => {
  const hidden = waveSrc.match(/className="wave-bg[^"]*"\s+aria-hidden="true"/g) ?? [];
  assert.ok(hidden.length >= 2, "each wave-bg variant root must carry aria-hidden=\"true\"");
});

test("the donor grid exposes aria-busy and a screen-reader loading status", () => {
  assert.match(donorsSrc, /<div className="donor-grid" aria-busy=\{loading\}>/);
  assert.match(donorsSrc, /<span className="sr-only" role="status">/);
});
