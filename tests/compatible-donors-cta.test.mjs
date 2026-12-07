import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const modalSrc = readFileSync(new URL("../src/components/CompatibilityModal.jsx", import.meta.url), "utf8");
const donorsSrc = readFileSync(new URL("../src/pages/DonorsPage.jsx", import.meta.url), "utf8");

test("CompatibilityModal CTA navigates to /donors with the selected group and compatible=1", () => {
  assert.match(modalSrc, /import \{ useNavigate \} from "react-router-dom"/, "useNavigate import missing");
  assert.match(
    modalSrc,
    /navigate\(`\/donors\?group=\$\{encodeURIComponent\(selected\)\}&compatible=1`\)/,
    "Find donors CTA navigation missing",
  );
});

test("CompatibilityModal CTA closes the modal before navigating", () => {
  assert.match(modalSrc, /onClose\(\);\s*navigate\(/, "CTA must close the modal before navigating");
});

test("DonorsPage reads compatible=1 from the URL when initialising includeCompatible", () => {
  assert.match(
    donorsSrc,
    /useState\(\(\) => \{[\s\S]*?new URLSearchParams\(window\.location\.search\)\.get\("compatible"\) === "1"[\s\S]*?\}\)/,
    "includeCompatible must be initialised from ?compatible=1",
  );
});
