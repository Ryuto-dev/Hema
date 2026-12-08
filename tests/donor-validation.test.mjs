import { test } from "node:test";
import assert from "node:assert/strict";
import { validateDonorForm } from "../src/utils/donorValidation.js";

const validForm = {
  name: "Ana Rao",
  email: "ana.rao@example.com",
  phone: "+91 98765 43210",
  city: "Mumbai",
  bloodGroup: "O-",
  eligible: true,
};

test("a complete, well-formed form validates cleanly", () => {
  assert.deepEqual(validateDonorForm(validForm), {});
});

test("missing required fields each name themselves", () => {
  const errors = validateDonorForm({
    name: "   ",
    email: "",
    phone: "",
    city: "",
    bloodGroup: "",
    eligible: false,
  });
  assert.equal(errors.name, "Name is required");
  assert.equal(errors.email, "Valid email required");
  assert.equal(errors.phone, "Phone number is required");
  assert.equal(errors.city, "Please select a city");
  assert.equal(errors.bloodGroup, "Please select your blood group");
  assert.equal(
    errors.eligible,
    "You must confirm that you meet the age and weight eligibility requirements",
  );
});

test("an email without @ or domain is rejected", () => {
  for (const bad of ["ana.example.com", "ana@", "@example.com", "ana example.com"]) {
    const errors = validateDonorForm({ ...validForm, email: bad });
    assert.equal(errors.email, "Valid email required", `email ${bad}`);
  }
});

test("phone digits outside 7-15 are rejected, 7-15 pass, separators ignored", () => {
  for (const bad of ["12345", "1234567890123456", "abc"]) {
    const errors = validateDonorForm({ ...validForm, phone: bad });
    assert.equal(errors.phone, "Enter a valid phone number (7-15 digits)", `phone ${bad}`);
  }
  assert.deepEqual(validateDonorForm({ ...validForm, phone: "+91 98765 43210" }), {});
  assert.deepEqual(validateDonorForm({ ...validForm, phone: "1234567" }), {});
  assert.deepEqual(validateDonorForm({ ...validForm, phone: "1".repeat(15) }), {});
});

test("an unchecked eligibility confirmation is its own error", () => {
  const errors = validateDonorForm({ ...validForm, eligible: false });
  assert.ok(errors.eligible);
  assert.equal(errors.email, undefined);
});
