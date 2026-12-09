# Release Management

How a change lands in a Hema release: versioning rules, the pre-release
checklist, and how contributors get credited. Pair this with
[DEPLOYMENT.md](DEPLOYMENT.md) for the Vercel pipeline and
[GIT_WORKFLOW.md](GIT_WORKFLOW.md) for the branch/PR conventions.

---

## Semantic Versioning Policy

Hema versions follow SemVer — `MAJOR.MINOR.PATCH`:

| Bump | When to use | Examples |
|---|---|---|
| **MAJOR** | Breaking route or architecture changes — anything that breaks an existing user flow, a documented URL, or a contributor's local setup | Removing or renaming a route (`/donors` → `/donor-list`), swapping the state layer, changing the required Node version |
| **MINOR** | New backwards-compatible user features — users see something new, nothing they rely on changes | Copy Requested Donors Shortlist button, FAQPage structured data, a new donor-card badge |
| **PATCH** | Bug fixes, accessibility patches, and documentation updates — no new user-facing surface | A detector false-positive fix, `aria-label` additions, docs like this one, dependency bumps that fix a defect |

Rules of thumb:

- If a user can *see or do* something they couldn't before → **MINOR**.
- If a user could see or do something before and now can't → **MAJOR**.
- If a user notices only that things work better → **PATCH**.
- Accessibility fixes are **PATCH** when they make an existing control behave
  correctly (labels, focus order), **MINOR** when they add a new affordance
  (e.g. a skip link), and **MAJOR** only if they change a documented flow.

## Pre-Release Verification Checklist

Run through this on `main` before cutting a release:

- [ ] `npm run lint` passes.
- [ ] `npm run build` passes.
- [ ] `npm run test:unit` passes.
- [ ] `CONTRIBUTORS.md` Hall of Fame is synced (the live badge block updates
      from GitHub on merge; check the rendered list includes the cycle's new
      contributors).
- [ ] Bump `version` in `package.json` to the next SemVer version.
- [ ] Git tag created (`v1.1.0` style — the tag matches the `package.json`
      version without the `v` prefix there) and pushed:
      `git tag vX.Y.Z && git push origin vX.Y.Z`.
- [ ] GitHub Release drafted from the tag, listing the MINOR features and the
      notable PATCH fixes, with links to the merged PRs.
- [ ] Live deployment verified on [https://hema-blood.vercel.app](https://hema-blood.vercel.app)
      — check the donor list loads, a request/cancel cycle works, and the
      theme toggle still flips Light/OLED Dark.

## Contributor Attribution

- Every merged PR automatically counts toward the live contributor gallery in
  [CONTRIBUTORS.md](../CONTRIBUTORS.md) (synced from the GitHub contributors
  API between the `CONTRIBUTORS-START` / `CONTRIBUTORS-END` markers).
- Release notes should credit first-time contributors by handle for their
  first merged PR (`@handle made their first contribution in #PR`).
- Do not hand-edit inside the live-sync markers; anything outside them is
  curated by hand.

## Hotfix Path

For a defect on production that can't wait for the normal cycle:

1. Branch from `main` (`hotfix/vX.Y.Z-short-description`).
2. Keep the change one-scope; run `npm run lint && npm run build && npm run test:unit`.
3. Open the PR, merge on green, bump the PATCH version, tag, and draft the
   release as above — the Vercel deployment picks the merge up automatically.
