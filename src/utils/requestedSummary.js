// The plain-text summary a blood seeker copies with one click to share
// every requested donor with a hospital coordinator or family group.
// The line shape matches the single-donor summary in DonorModal.
export function formatRequestedSummary(donors) {
  return donors
    .filter((d) => d.requested)
    .map((d) => `Donor: ${d.name} | Blood Type: ${d.bloodGroup} | City: ${d.city}`)
    .join("\n");
}
