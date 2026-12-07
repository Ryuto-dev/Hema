import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const css = readFileSync(join(here, "..", "src", "App.css"), "utf8");

function printBlock() {
  const start = css.indexOf("@media print {");
  assert.notEqual(start, -1, "print stylesheet missing @media print block");
  return css.slice(start);
}

test("print stylesheet hides chrome elements", () => {
  const block = printBlock();
  for (const selector of [".navbar", ".footer", ".wave-bg", ".toast-stack", ".modal-footer"]) {
    assert.ok(block.includes(selector), `print stylesheet does not hide ${selector}`);
  }
});

test("print stylesheet hides page content behind the modal", () => {
  assert.match(printBlock(), /:not\(:has\(\.modal-overlay\)\)/, "print stylesheet does not hide sibling page content behind the modal");
});

test("print stylesheet forces readable text inside the modal", () => {
  assert.match(printBlock(), /\.modal \*[\s\S]*?color:\s*#111\s*!important/, "print stylesheet does not force dark text on all modal descendants");
});
