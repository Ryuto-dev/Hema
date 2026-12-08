<p align="right"><a href="Home"><img src="https://raw.githubusercontent.com/TheVicky1/Hema/main/public/hema-logo.png" alt="HEMA Logo" width="28" height="28" align="left" /></a> <a href="Home">Wiki Home</a> &gt; <strong>12. Testing & QA Matrix</strong></p>

# Testing & Quality Assurance Matrix

**HEMA** uses Node's zero-dependency built-in test runner (`node --test`) paired with `esbuild` component bundling for fast, deterministic verification on both Linux and Windows (`Node 20+`).

---

## 🧪 Running All Quality Gates Locally

```bash
# 1. Zero-Secret Scan
node scratch/secret-scan.mjs

# 2. Markdown Relative Link Audit
node scratch/check-links.mjs

# 3. Unit & Behavioural Tests (46+ tests)
npm run test:unit

# 4. ESLint Code Quality Check
npm run lint

# 5. Vite Production Build
npm run build
```

---

## 📋 Current Test Suites

| Suite | Location | Coverage |
| :--- | :--- | :--- |
| **Toast Event Bus** | `src/utils/toast.test.mjs` | `addToast`, `setToastHandler(null)`, handler replacement |
| **Donors Filter** | `src/utils/donors-filter.test.mjs` | Resetting `includeCompatible` when `All` is selected |
| **Top Cities** | `src/utils/topCities.test.mjs` | Case-insensitive deduplication, ordering, and chip limits |
| **Compatibility Rules** | `tests/compatibility-rules.test.mjs` | Inverse ABO/Rh donor-recipient mapping integrity |
| **Compatibility CTA** | `tests/compatible-donors-cta.test.mjs` | Modal navigation to `/donors?group=...&compatible=1` |
| **Donor Context** | `tests/donor-context.test.mjs` | `addDonor`, `requestDonor`, `cancelRequest`, failed-fetch resilience |
| **Saved Donors Shortlist** | `tests/saved-donors.test.mjs` | `localStorage` persistence, `Saved` filter, corrupt/restricted storage |
| **Availability Pills** | `tests/donors-availability-pills.test.mjs` | Live per-group counts and loading-state hiding |
| **Search Shortcuts** | `tests/search-shortcut-helpers.test.mjs`, `tests/donors-search-shortcut.test.mjs` | `/`, `Ctrl+K`, `Cmd+K`, `Escape`, typing-target guards |
| **Sort Selector** | `tests/donors-sort-selector.test.mjs` | `Sort By` options, comparators, `clearFilters` reset |
| **Route Code Splitting** | `tests/app-route-lazy.test.mjs` | `React.lazy`, `Suspense`, and `RouteErrorBoundary` |
| **SEO Assets** | `tests/seo-files.test.mjs` | `public/robots.txt` and `public/sitemap.xml` canonical origin checks |
| **StatsBar Animation** | `tests/statsbar-count-up.test.mjs` | Count-up animation and `prefers-reduced-motion` sync |

---

**Keywords:** Node.js built-in test runner, node:test, unit testing React 19, QA quality gates, esbuild test harness, zero-dependency testing.
