<p align="right"><a href="Home"><img src="https://raw.githubusercontent.com/TheVicky1/Hema/main/public/hema-logo.png" alt="HEMA Logo" width="28" height="28" align="left" /></a> <a href="Home">Wiki Home</a> &gt; <strong>04. Codebase Tour</strong></p>

# Codebase Tour & Directory Map

A complete map of the **HEMA** repository structure so contributors can locate components, hooks, utilities, tests, and automation scripts in seconds.

---

## 📂 Repository Structure

```text
Hema/
├── .github/workflows/       # CI quality gates, contributor sync, welcome bot, dependency audit
├── docs/                    # In-repo engineering guides (CI, Deployment, Performance, Routing, Security, VS Code)
├── public/                  # Static assets: hema-logo.png, hema-logo.svg, robots.txt, sitemap.xml
├── scratch/                 # Audit scripts: secret-scan.mjs, check-links.mjs, check-dependency-health.mjs
├── scripts/                 # Repo automation: sync-contributors.mjs
├── src/
│   ├── components/          # Reusable UI: Navbar, Footer, DonorCard, DonorModal, CompatibilityModal,
│   │                        #   EligibilityCheck, EmergencyBanner, ErrorBoundary, ToastContainer,
│   │                        #   StatsBar, SkeletonCard, WaveBackground, BackToTop, ScrollToTop, HemaLogo
│   ├── context/             # DonorContext.jsx, context.js, useDonors.js
│   ├── hooks/               # useDebounce.js, useDocumentTitle.js
│   ├── pages/               # HomePage, DonorsPage, BecomeDonorPage, HowItWorksPage, AboutPage, NotFoundPage
│   ├── utils/               # compatibility.js, donorCounts.js, searchShortcut.js, toast.js, topCities.js + *.test.mjs
│   ├── App.jsx              # Theme state, ErrorBoundary, lazy-loaded routes, AppShell
│   ├── App.css              # Component, responsive, print, and reduced-motion styles
│   └── index.css            # Design tokens (Light / OLED Dark), :focus-visible, scrollbars
├── tests/                   # Node built-in unit & behavioural test suites (*.test.mjs)
├── wiki/                    # 24-chapter documentation hub (synced with GitHub Wiki)
├── index.html               # SEO meta tags, Open Graph, Twitter Cards, Schema.org JSON-LD
├── package.json             # Scripts: dev, build, lint, preview, test:unit
└── vite.config.js           # Vite 7 + React plugin configuration
```

---

**Keywords:** React codebase structure, Vite 7 project layout, modular components, Node test runner, open source directory map.
