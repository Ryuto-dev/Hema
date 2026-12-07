// Regression test: App.jsx must load route pages with React.lazy and wrap the
// routes in a Suspense boundary whose fallback is a polite live region.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(path.join(root, "src/App.jsx"), "utf8");

const pages = ["HomePage", "DonorsPage", "BecomeDonorPage", "AboutPage", "HowItWorksPage", "NotFoundPage"];

test("every route page is lazy-loaded via React.lazy", () => {
  for (const page of pages) {
    const re = new RegExp(`const ${page}\\s*=\\s*lazy\\(\\(\\)\\s*=>\\s*import\\(`);
    assert.match(src, re, `${page} should be declared with lazy(() => import(...))`);
  }
  assert.doesNotMatch(src, /^import \w+ from "\.\/pages\//m, "pages must not be eagerly imported");
});

test("Routes are wrapped in Suspense with a polite status fallback", () => {
  assert.match(src, /<Suspense fallback=\{<RouteFallback \/>\}>\s*<Routes>/);
  assert.match(src, /<\/Routes>\s*<\/Suspense>/);
  assert.match(src, /role="status"\s+aria-live="polite"/);
});

test("Suspense is inside a RouteErrorBoundary that handles failed chunk loads", () => {
  assert.match(src, /class RouteErrorBoundary extends Component/);
  assert.match(src, /static getDerivedStateFromError\(\)/);
  assert.match(src, /<RouteErrorBoundary>\s*<Suspense fallback=\{<RouteFallback \/>\}>/);
  assert.match(src, /<\/Suspense>\s*<\/RouteErrorBoundary>/);
  assert.match(src, /role="alert"/);
});
