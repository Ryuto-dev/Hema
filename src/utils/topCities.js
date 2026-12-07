// Returns up to `limit` city names ordered by donor count. Cities are matched
// case-insensitively, so "Austin" and "austin" count as one city; the label
// shown is the spelling seen first.
export function getTopCities(donors, limit = 5) {
  const counts = new Map();
  donors.forEach((d) => {
    const key = d.city.toLowerCase();
    const entry = counts.get(key);
    if (entry) entry.count += 1;
    else counts.set(key, { label: d.city, count: 1 });
  });
  return [...counts.values()]
    .sort((a, b) => b.count - a.count)
    .slice(0, limit)
    .map((entry) => entry.label);
}
