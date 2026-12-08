<p align="right"><a href="Home"><img src="https://raw.githubusercontent.com/TheVicky1/Hema/main/public/hema-logo.png" alt="HEMA Logo" width="28" height="28" align="left" /></a> <a href="Home">Wiki Home</a> &gt; <strong>02. Platform Features</strong></p>

# Platform Features & Capabilities

Every feature in **HEMA** is engineered for speed, accessibility (WCAG 2.1 AA), and zero-dependency reliability.

---

## 🩸 1. Smart Donor Directory (`/donors`)
- **Live Blood Group Availability Pills:** Shows real-time available donor counts per blood type (`A+`, `A-`, `B+`, `B-`, `AB+`, `AB-`, `O+`, `O-`, `All`) via `src/utils/donorCounts.js`.
- **ABO / Rh Compatibility Matching:** Toggle **Include Compatible** (`src/utils/compatibility.js`) to automatically include all medically compatible donor blood groups.
- **Debounced City Search & Top Cities:** 180ms debounced city search (`src/hooks/useDebounce.js`) plus case-insensitive deduplicated top-city quick chips (`src/utils/topCities.js`).
- **Keyboard Shortcuts:** Press `/` or `Ctrl+K` / `Cmd+K` (`src/utils/searchShortcut.js`) to focus the search box; press `Escape` to clear or blur.
- **URL-Synced Filters & Shareable Links:** `?group=`, `?city=`, and `?avail=1` stay synchronized via `useSearchParams` (`replace: true`), with a one-click **Copy Search Link** button.
- **Saved Donor Shortlist & Request Tracking:** Bookmark urgent donors into `localStorage` (`hema-saved-donors`), filter by **Saved** or **Requested Only**, sort by Availability / Donations / Name, and undo requests cleanly.

## 🪟 2. Accessible Modals & Inspection
- **`DonorModal`:** Displays donor avatar, blood group, city, donation count, and last donated date, with **Copy Info**, **Print** (`@media print` stylesheet), **Send Request** / **Undo Request**, full `Tab` / `Shift+Tab` focus trap, `Escape` close, and trigger focus restoration.
- **`CompatibilityModal`:** Interactive 8-group ABO/Rh matrix with a direct **Find `{selected}` Donors** CTA that navigates straight to `/donors?group=...&compatible=1`.

## ✅ 3. Donor Onboarding & Eligibility (`/how-it-works` & `/become-donor`)
- **Eligibility Quick-Check (`EligibilityCheck.jsx`):** 4-item interactive self-check (Age 18-65, Weight >= 50 kg, 90+ days since last donation, Feeling healthy today) with live screen-reader status and direct CTA to `/become-donor`.
- **Emergency Medical Helpline Banner (`EmergencyBanner.jsx`):** Prominent safety guidance (`108` / `112` / `911`) displayed on `HomePage` and `HowItWorksPage`.
- **Accessible Registration Form (`BecomeDonorPage.jsx`):** Full validation with `aria-invalid`, `aria-describedby`, and automatic focus movement to the first invalid field.

## 🛡️ 4. Resilience, Notifications & SEO
- **App-Wide `ErrorBoundary` & Chunk-Failure Boundary:** Graceful recovery screens for runtime errors and stale lazy-loaded route chunks.
- **Hover-Pausable Toast Bus (`ToastContainer.jsx`):** Synced CSS progress bar (`toastProgress`) that pauses on hover and respects `prefers-reduced-motion`.
- **Technical SEO:** Dynamic per-route `<title>` & `<meta name="description">` (`useDocumentTitle.js`), `public/robots.txt`, `public/sitemap.xml`, `noindex, follow` on 404 (`NotFoundPage.jsx`), Open Graph, Twitter Cards, and Schema.org JSON-LD.

---

**Keywords:** React 19 features, blood group compatibility matrix, WCAG 2.1 focus trap, URL filter sync, localStorage shortlist, technical SEO, Vite 7.
