import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/pages/DonorsPage.jsx", import.meta.url), "utf8");

test("DonorsPage renders an accessible Sort By select with three options", () => {
  const selects = src.match(/<select[\s\S]*?<\/select>/g) ?? [];
  const match = selects.find((s) => s.includes('aria-label="Sort donors by"'));
  assert.ok(match, 'Sort selector missing: no <select aria-label="Sort donors by">');
  for (const value of ["availability", "donations", "name"]) {
    assert.ok(match.includes(`value="${value}"`), `Sort option missing: ${value}`);
  }
});

test("donor list is sorted with the comparator chosen by sortBy", () => {
  assert.match(src, /\.sort\(SORT_COMPARATORS\[sortBy\]\)/, "Sort not driven by SORT_COMPARATORS[sortBy]");
});

test("clearFilters resets sortBy to availability", () => {
  const clear = src.match(/const clearFilters = \(\) => \{[\s\S]*?\};/);
  assert.ok(clear, "clearFilters not found");
  assert.ok(clear[0].includes('setSortBy("availability")'), "clearFilters does not reset sortBy");
});
