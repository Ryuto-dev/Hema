# Routing Guide (React Router v7)

Hema is a client-side Single Page Application. **React Router DOM v7** owns the
URL: it maps paths to page components, restores scroll position on navigation,
and keeps the document title in sync with the active route. This guide is the
single reference for every route, plus the checklist for adding a new one.

---

## Route Table

All routes are registered in `src/App.jsx` inside `<BrowserRouter>` →
`<Routes>`. Page components are lazy-loaded with `React.lazy` and served
through a `<Suspense>` boundary (`RouteFallback`), so each page is a separate
chunk in the production build.

| Path             | Page component      | Lazy import                          | Document title                              |
| ---------------- | ------------------- | ------------------------------------ | ------------------------------------------- |
| `/`              | `HomePage`          | `./pages/HomePage`                   | Hema - Community Blood Donor Network        |
| `/donors`        | `DonorsPage`        | `./pages/DonorsPage`                 | Find Blood Donors \| Hema                   |
| `/become-donor`  | `BecomeDonorPage`   | `./pages/BecomeDonorPage`            | Become a Donor \| Hema                      |
| `/how-it-works`  | `HowItWorksPage`    | `./pages/HowItWorksPage`             | How It Works \| Hema                        |
| `/about`         | `AboutPage`         | `./pages/AboutPage`                  | About Hema \| Hema                          |
| `*` (catch-all)  | `NotFoundPage`      | `./pages/NotFoundPage`               | Page Not Found \| Hema                      |

The `*` wildcard must stay **last**: React Router matches routes in order, so
the catch-all only sees paths no earlier route claimed.

Two route-level safeguards wrap the `<Routes>` tree:

- **`RouteErrorBoundary`** catches a failed chunk load (network error, or a
  stale tab after a deploy changed the hashed filenames) and offers a
  *Reload page* button instead of leaving the Suspense fallback pending.
- **`ScrollToTop`** (see below) runs on every navigation.

---

## Scroll & Title Behavior — `src/components/ScrollToTop.jsx`

`ScrollToTop` renders nothing. It subscribes to the router location and, on
every `pathname` change:

1. **Resets scroll to the top** — `window.scrollTo({ top: 0, behavior: "instant" })`.
   SPA navigation keeps the scroll position of the previous page by default;
   without this a user landing on `/become-donor` from the footer of a long
   page would arrive mid-scroll.
2. **Syncs `document.title`** against the `ROUTE_TITLES` table via
   `matchPath`. Unmatched paths (the `*` route) get
   `Page Not Found | Hema`.

The tab title updates *after* the route changes, so bookmarks and browser
history always carry a meaningful name.

---

## Navigation Sources

| Source | File | Notes |
| ------ | ---- | ----- |
| Navbar | `src/components/Navbar.jsx` | `<NavLink>` for the five pages (active route highlighted via `aria-current`), plus a brand `<Link to="/">`. |
| Footer | `src/components/Footer.jsx` | `<Link>` columns rendered from a config array. |
| In-page CTAs | e.g. `HomePage`, `HowItWorksPage` | `<Link>` / `useNavigate()` to `/donors`, `/become-donor`. |
| 404 quick chips | `src/pages/NotFoundPage.jsx` | Deep-links into `/donors?group=<type>` — DonorsPage reads the query parameter on mount. |

External URLs use plain `<a>`; everything internal is `<Link>`/`<NavLink>` so
navigation stays client-side.

---

## Adding a New Route — 3-Step Checklist

1. **Create the page** in `src/pages/` (e.g. `src/pages/PartnersPage.jsx`)
   and lazy-register it in `src/App.jsx`:

   ```jsx
   const PartnersPage = lazy(() => import("./pages/PartnersPage"));
   // inside <Routes>:
   <Route path="/partners" element={<PartnersPage />} />
   ```

2. **Add the nav link** in `src/components/Navbar.jsx` (and/or the footer
   column array in `src/components/Footer.jsx`) so the page is reachable.

3. **Add the document title** to `ROUTE_TITLES` in
   `src/components/ScrollToTop.jsx` — otherwise every visit falls back to
   `Page Not Found | Hema`.

Then verify: `npm run lint`, `npm run build`, `npm run test:unit` — and check
the new URL directly in the browser (a hard reload exercises the chunk load).

---

## Related Documents

- [ARCHITECTURE.md](ARCHITECTURE.md) — component hierarchy and data flow.
- [DEVELOPMENT.md](DEVELOPMENT.md) — local setup and scripts.
- [FAQ.md](FAQ.md) — troubleshooting.
