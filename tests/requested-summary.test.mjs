// The one-click requested-donor list copies a clean plain-text summary;
// the formatting helper is tested here (issue #205).
import { test } from "node:test";
import assert from "node:assert/strict";
import { formatRequestedSummary } from "../src/utils/requestedSummary.js";

test("only donors marked as requested appear in the summary", () => {
  const summary = formatRequestedSummary([
    { name: "Ada Okafor", bloodGroup: "O+", city: "Osaka", requested: true },
    { name: "Ben Ito", bloodGroup: "A-", city: "Kyoto", requested: false },
    { name: "Chen Li", bloodGroup: "AB+", city: "Kobe", requested: true },
  ]);
  assert.equal(summary, "Donor: Ada Okafor | Blood Type: O+ | City: Osaka\nDonor: Chen Li | Blood Type: AB+ | City: Kobe");
});

test("a single requested donor is one line and an empty list is empty", () => {
  assert.equal(
    formatRequestedSummary([{ name: "Ada Okafor", bloodGroup: "O+", city: "Osaka", requested: true }]),
    "Donor: Ada Okafor | Blood Type: O+ | City: Osaka",
  );
  assert.equal(formatRequestedSummary([]), "");
});
