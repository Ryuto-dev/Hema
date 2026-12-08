# Performance Guide

Hema is built to load fast and stay smooth in the moments it is needed. This
guide explains the performance patterns already in the codebase, why they
exist, and the rules that keep a change from quietly regressing them.

---

## Zero Cumulative Layout Shift (CLS) — `src/components/SkeletonCard.jsx`

While the donor list loads, `DonorsPage` renders one `SkeletonCard` per slot
instead of an empty grid or a spinner. The skeleton is a plain `div` tree with
the same blocks a real `DonorCard` occupies — avatar chip, two text lines, a
button bar (`.skel-avatar`, `.skel-sm`, `.skel-md`, `.skel-btn` in
`src/App.css`) — so when real data arrives, nothing on the page moves:
**CLS stays at 0**.

Rules of thumb:

- Reserve space **before** data arrives; never insert content that pushes
  existing content down.
- Match the skeleton's block sizes to the real card's, so the swap is
  invisible.
- Don't gate first paint on a network request.

---

## GPU-Composited Animations — `src/components/WaveBackground.jsx`

The background orbs (`wave-orb-1..3`) animate with `transform:
translate(…) scale(…)` keyframes only (`waveFloat1..3` in `src/App.css`).
`transform` and `opacity` are composited on the GPU — they never trigger
layout or paint. Animating layout properties (`top`, `left`, `width`,
`height`, `margin`) forces the browser to reflow every frame and is the
fastest way to drop frames on a mid-range phone.

Rule: **animate `transform` and `opacity`, nothing else.** The orbs also run
on `prefers-reduced-motion`-aware durations, and are pure CSS — no JS timers
ticking per frame.

---

## Bundle Hygiene

- **Dependencies stay minimal** — React 19, React Router v7, and
  `lucide-react` icons (tree-shaken per import) cover the whole UI. A new
  dependency must earn its kilobytes.
- **Route-level code splitting** — every page is `React.lazy`-loaded in
  `src/App.jsx`, so first paint ships only the shell and the active page.
- **No audio/asset weight** — feedback effects (see `src/utils/feedback.js`)
  synthesize sound with the Web Audio API instead of shipping `.mp3` files.

Check what you actually ship:

```bash
npm run build
# the Vite output prints per-chunk sizes; the entry chunk is the one that matters
```

---

## Measuring Locally

```bash
npm run build
npm run preview
```

Then open Chrome DevTools:

- **Lighthouse** (Performance tab) — run against the preview URL for LCP, CLS,
  INP, and TBT.
- **Performance panel** — record a session scroll: long tasks over 50 ms are
  regressions to investigate.
- **Elements → Layout Shift regions** — blue flashes show shifts; there should
  be none after the skeleton swap.

---

## Related Documents

- [ARCHITECTURE.md](ARCHITECTURE.md) — how the pages and data flow fit together.
- [DEVELOPMENT.md](DEVELOPMENT.md) — scripts and local setup.
