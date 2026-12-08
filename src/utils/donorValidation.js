// Pure validation for the donor registration form: the exact rules and error
// messages BecomeDonorPage renders, extracted so node:test can guard them.

export function validateDonorForm(form) {
  const e = {};
  if (!form.name.trim()) e.name = "Name is required";
  if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
  if (!form.phone.trim()) {
    e.phone = "Phone number is required";
  } else {
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      e.phone = "Enter a valid phone number (7-15 digits)";
    }
  }
  if (!form.city) e.city = "Please select a city";
  if (!form.bloodGroup) e.bloodGroup = "Please select your blood group";
  if (!form.eligible) e.eligible = "You must confirm that you meet the age and weight eligibility requirements";
  return e;
}
