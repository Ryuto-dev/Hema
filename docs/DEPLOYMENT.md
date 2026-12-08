# Deployment Guide (Vercel)

How Hema goes from a push to a live URL, and how the SPA routing setup works.
The production deployment runs on **Vercel**:

> 🌐 **Live app:** [https://hema-blood.vercel.app](https://hema-blood.vercel.app)

---

## Build Settings

Hema is a Vite single-page application. The Vercel project settings mirror
`package.json`:

| Setting | Value |
| ------- | ----- |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm ci` |

Node.js 20.x matches the version CI pins (`.github/workflows/ci.yml`).

---

## SPA Route Rewrites

Hema uses React Router in **browser history mode** — real URLs like
`/donors` and `/become-donor` with no `#` fragment. A hard refresh (or a
shared link) asks the server for that exact path, but the only file Vercel
serves from a Vite build is `dist/index.html`. Without a rewrite, refreshing
`/donors` returns a **404**.

The fix is a fallback rewrite: serve `index.html` for every path and let
React Router resolve the route client-side. The deployment currently carries
this configuration on the Vercel side. To keep it in code instead — which
makes the routing behavior reviewable in PRs — commit a `vercel.json` at the
repo root:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Notes:

- The rewrite must not swallow build assets: Vercel serves files that exist in
  `dist` (JS, CSS, images) before applying rewrites, so `assets/*` keeps
  working.
- Client-side 404s still work — the `*` route in `src/App.jsx` renders
  `NotFoundPage` for unknown paths.

---

## Preview Deployments

Every pull request gets an isolated **preview deployment** with its own URL
(look for the `vercel[bot]` comment on the PR — the first deploy from a new
fork needs a team member to authorize it). The preview builds the PR's merge
commit with the same command as production, so:

- reviewers click through the actual changed UI, not a description of it;
- the production URL is never affected by a PR branch.

A preview becomes the production deployment when the PR merges to `main`.

---

## Rollbacks

Vercel keeps every deployment. **Deployments →** pick a previous production
deployment → **⋯ → Promote to Production** restores that build instantly —
no rebuild needed. If a bad change only reached production through a merge,
this is faster than a revert commit (do the revert afterwards anyway so
`main` matches what runs).

---

## Related Documents

- [DEVELOPMENT.md](DEVELOPMENT.md) — local setup and `npm run preview`.
- [ARCHITECTURE.md](ARCHITECTURE.md) — how the pages and routing fit together.
