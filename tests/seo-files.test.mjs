// Regression test: public/robots.txt and public/sitemap.xml must exist and use the
// canonical production origin declared in index.html, listing every public route.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => path.join(root, rel);

const routes = ["/", "/donors", "/become-donor", "/how-it-works", "/about"];

function canonicalOrigin() {
  const html = readFileSync(read("index.html"), "utf8");
  const m = html.match(/<link\s+rel="canonical"\s+href="(https?:\/\/[^/"]+)\/?"/);
  assert.ok(m, "index.html has no canonical link");
  return m[1];
}

test("public/robots.txt allows crawlers and points to the sitemap on the canonical origin", () => {
  assert.ok(existsSync(read("public/robots.txt")), "public/robots.txt is missing");
  const robots = readFileSync(read("public/robots.txt"), "utf8");
  assert.match(robots, /^User-agent:\s*\*/m);
  assert.match(robots, /^Allow:\s*\/\s*$/m);
  assert.ok(
    robots.includes(`Sitemap: ${canonicalOrigin()}/sitemap.xml`),
    "robots.txt Sitemap directive does not use the canonical origin"
  );
});

test("public/sitemap.xml lists every public route on the canonical origin", () => {
  assert.ok(existsSync(read("public/sitemap.xml")), "public/sitemap.xml is missing");
  const xml = readFileSync(read("public/sitemap.xml"), "utf8");
  assert.match(xml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const origin = canonicalOrigin();
  const expected = routes.map((r) => `${origin}${r === "/" ? "/" : r}`);
  assert.deepEqual(locs, expected, "sitemap <loc> entries do not match the canonical routes");
});
