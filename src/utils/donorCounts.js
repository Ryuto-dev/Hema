export function countAvailableByGroup(donors, bloodGroups) {
  const counts = Object.fromEntries(bloodGroups.map((group) => [group, 0]));
  for (const donor of donors) {
    if (!donor.available) continue;
    counts.All += 1;
    if (Object.hasOwn(counts, donor.bloodGroup)) counts[donor.bloodGroup] += 1;
  }
  return counts;
}
