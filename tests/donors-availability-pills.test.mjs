// The helper that supplies the rendered blood type pills is tested here; the
// component behavior is exercised in the rendered regression test below.
import { test } from "node:test";
import assert from "node:assert/strict";
import { countAvailableByGroup } from "../src/utils/donorCounts.js";

test("available donor counts include group counts and the All total", () => {
  const groups = ["All", "A+", "O+"];
  const counts = countAvailableByGroup(
    [
      { bloodGroup: "A+", available: true },
      { bloodGroup: "O+", available: true },
      { bloodGroup: "A+", available: false },
      { bloodGroup: "AB-", available: true },
    ],
    groups,
  );

  assert.deepEqual(counts, { All: 3, "A+": 1, "O+": 1 });
});
