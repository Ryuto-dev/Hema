// The FAQPage JSON-LD on HowItWorksPage is generated from the same faqs
// array the accordion renders; the schema shape is tested here (#207).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { buildFaqSchema } from "../src/utils/faqSchema.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pageSrc = readFileSync(path.join(root, "src/pages/HowItWorksPage.jsx"), "utf8");

test("buildFaqSchema produces a valid FAQPage document", () => {
  const schema = buildFaqSchema([
    { q: "Is Hema free to use?", a: "Yes, completely free." },
    { q: "How often can I donate blood?", a: "Whole blood every 56 days." },
  ]);
  assert.equal(schema["@context"], "https://schema.org");
  assert.equal(schema["@type"], "FAQPage");
  assert.equal(schema.mainEntity.length, 2);
  assert.deepEqual(schema.mainEntity[0], {
    "@type": "Question",
    name: "Is Hema free to use?",
    acceptedAnswer: { "@type": "Answer", text: "Yes, completely free." },
  });
});

test("the JSON-LD is mounted from the rendered faqs array and cleaned up", () => {
  // Single source of truth: the effect uses the page's own faqs array.
  assert.match(pageSrc, /JSON\.stringify\(buildFaqSchema\(faqs\)\)/);
  assert.match(pageSrc, /setAttribute\("data-schema", "hema-faq"\)/);
  assert.match(pageSrc, /return \(\)\s*=>\s*\{\s*script\.remove\(\);\s*\};/);
});
