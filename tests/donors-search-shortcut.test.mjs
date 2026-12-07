import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/pages/DonorsPage.jsx", import.meta.url), "utf8");
const css = readFileSync(new URL("../src/App.css", import.meta.url), "utf8");

test("DonorsPage listens for Ctrl+K / Cmd+K as well as /", () => {
  assert.match(src, /isSearchFocusShortcut\(event\)/, "Ctrl+K / Cmd+K shortcut missing");
  assert.match(src, /isTypingTarget\(document\.activeElement\)/, "typing-target guard missing");
});

test("city search input handles Escape to clear or blur", () => {
  assert.match(src, /handleSearchEscape\(e, searchCity/, "Escape handler missing");
});

test("city search shows an accessible kbd hint", () => {
  assert.match(src, /<kbd className="search-kbd" aria-hidden="true">\/<\/kbd>/, "kbd hint missing");
});

test("kbd hint is hidden on narrow screens", () => {
  assert.match(css, /@media \(max-width: 600px\) \{\s*\.search-kbd \{ display: none; \}\s*\}/, "narrow-screen kbd rule missing");
});
