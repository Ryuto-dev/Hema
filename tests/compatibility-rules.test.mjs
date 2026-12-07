import assert from "node:assert/strict";
import { test } from "node:test";
import {
  BLOOD_GROUPS,
  COMPATIBLE_DONORS_FOR,
  COMPATIBLE_RECIPIENTS_FOR,
  isCompatibleDonor,
} from "../src/utils/compatibility.js";

test("compatibility directions are derived as inverses", () => {
  for (const donorGroup of BLOOD_GROUPS) {
    const expectedRecipients = BLOOD_GROUPS.filter((recipientGroup) =>
      COMPATIBLE_DONORS_FOR[recipientGroup].includes(donorGroup),
    );

    assert.deepEqual(COMPATIBLE_RECIPIENTS_FOR[donorGroup], expectedRecipients);
    for (const recipientGroup of BLOOD_GROUPS) {
      assert.equal(
        COMPATIBLE_RECIPIENTS_FOR[donorGroup].includes(recipientGroup),
        isCompatibleDonor(recipientGroup, donorGroup),
        `${donorGroup} to ${recipientGroup}`,
      );
    }
  }
});
