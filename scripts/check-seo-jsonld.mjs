// Regression check for index.html SEO metadata.
// Ensures the WebApplication JSON-LD block exists, parses, and makes no
// unrequested pricing or category claims (no offers, no applicationCategory).
import { readFileSync } from "node:fs";

const path = process.argv[2] ?? new URL("../index.html", import.meta.url);
const html = readFileSync(path, "utf8");
const match = html.match(
  /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
);
if (!match) {
  console.error("FAIL: JSON-LD block missing from index.html");
  process.exit(1);
}

let data;
try {
  data = JSON.parse(match[1]);
} catch (err) {
  console.error(`FAIL: JSON-LD block does not parse: ${err.message}`);
  process.exit(1);
}

if (data["@type"] !== "WebApplication") {
  console.error("FAIL: JSON-LD @type is not WebApplication");
  process.exit(1);
}
for (const key of ["offers", "applicationCategory"]) {
  if (key in data) {
    console.error(`FAIL: JSON-LD contains unrequested "${key}" claim`);
    process.exit(1);
  }
}
console.log("PASS: JSON-LD WebApplication block is valid and has no unrequested claims");
