<p align="right"><a href="Home"><img src="https://raw.githubusercontent.com/TheVicky1/Hema/main/public/hema-logo.png" alt="HEMA Logo" width="28" height="28" align="left" /></a> <a href="Home">Wiki Home</a> &gt; <strong>22. Performance & Core Web Vitals</strong></p>

# Performance & Core Web Vitals

**HEMA** is tuned for fast emergency load times, minimal JavaScript payloads, and zero layout shift across desktop and mobile networks.

---

## ⚡ Implemented Optimizations

1. **Route-Based Code Splitting (`src/App.jsx`):**
   - `HomePage`, `DonorsPage`, `BecomeDonorPage`, `HowItWorksPage`, `AboutPage`, and `NotFoundPage` are loaded on demand via `React.lazy()` + `<Suspense>` and protected by `RouteErrorBoundary`.
2. **Zero-CLS Shimmer Skeletons (`src/components/SkeletonCard.jsx`):**
   - Loading placeholders match exact `DonorCard` dimensions so Cumulative Layout Shift (CLS) stays near zero during fetch.
3. **Debounced Search (`src/hooks/useDebounce.js`):**
   - City filter input debounces at 180ms while instant clear bypasses the timer for snappy resets.
4. **Memoized Derived Counts (`src/utils/donorCounts.js`):**
   - Per-blood-group availability counts are memoized with `useMemo` on `DonorsPage`.
5. **Reduced-Motion Support:**
   - Toast progress bars (`src/App.css`) and `StatsBar` count-ups respect `prefers-reduced-motion: reduce`.

---

**Keywords:** Core Web Vitals, React.lazy code splitting, Vite 7 bundle optimization, Cumulative Layout Shift, shimmer skeleton, web performance.
