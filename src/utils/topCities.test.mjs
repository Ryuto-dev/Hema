import { test } from "node:test";
import assert from "node:assert/strict";
import { getTopCities } from "./topCities.js";

test("mixed-case spellings of one city count as a single top city", () => {
  const donors = [
    { city: "Austin" },
    { city: "austin" },
    { city: "AUSTIN" },
    { city: "Dallas" },
    { city: "Houston" },
  ];
  const top = getTopCities(donors, 5);
  assert.deepEqual(top.map((c) => c.toLowerCase()), ["austin", "dallas", "houston"]);
  assert.equal(top.length, 3, "duplicate city chips for differently-cased names");
});

test("cities are ordered by count and limited", () => {
  const donors = [
    ...Array(3).fill({ city: "Pune" }),
    ...Array(2).fill({ city: "delhi" }),
    { city: "Agra" },
    { city: "agra" },
    { city: "Goa" },
    { city: "Kochi" },
  ];
  assert.deepEqual(getTopCities(donors, 2), ["Pune", "delhi"]);
});
