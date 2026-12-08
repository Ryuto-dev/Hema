# CI Pipeline & Quality Gates

Every push to `main` and every pull request runs the same automated checks
defined in `.github/workflows/`. This guide explains what each workflow does,
why it exists, and how to run the exact same checks locally in about 30
seconds before you push.

---

## The Workflows

`.github/workflows/` holds four workflows:

| Workflow file | Name | Runs on | What it does |
| ------------- | ---- | ------- | ------------ |
| `ci.yml` | Continuous Integration | push to `main`, PRs targeting `main` | The quality gates every PR must pass. |
| `dependency-audit.yml` | Dependency Security Audit | push to `main`, PRs targeting `main`, and a weekly schedule (Mondays 09:00 UTC) | Lockfile sync and vulnerability gates. |
| `sync-contributors.yml` | Sync Contributors | push to `main` and merged PRs (manual dispatch too) | Refreshes the contributors list in `README.md` / `CONTRIBUTORS.md` and commits it. |
| `welcome-contributor.yml` | Welcome First-Time Contributor | PRs from first-time contributors | Posts a welcome message with getting-started links. |

Concurrent runs are deduplicated: `ci.yml` sets `concurrency` with
`cancel-in-progress: true`, so a new push to the same PR cancels the older
run instead of queueing behind it.

---

## `ci.yml` — Quality Gates & Verification

One job on Node.js `20.x`, in this order:

1. **Clean install** — `npm ci` (exact lockfile, never a drifted `npm install`).
2. 🔒 **Zero-Secret Scan** — `node scratch/secret-scan.mjs` fails the build if
   anything secret-shaped (API keys, tokens, private keys) appears in the
   tree.
3. 🔗 **Markdown Relative Link Audit** — `node scratch/check-links.mjs`
   verifies every relative link in the required Markdown documents resolves
   to a file.
4. 🧪 **Unit Tests** — `npm run test:unit` (Node's built-in test runner).
5. 🧹 **ESLint Code Quality** — `npm run lint`.
6. 🏗️ **Vite Production Build** — `npm run build`.

A red ❌ on any gate fails the whole job. The order is deliberate: the cheap,
mechanical gates (secrets, links) run before the slower install/build steps
that depend on them.

---

## `dependency-audit.yml` — Dependency Security Audit

- `node scratch/check-dependency-health.mjs` — checks dependency health and
  that `package.json` and `package-lock.json` agree.
- `npm audit --audit-level=high` — reports high and critical vulnerabilities.
  A non-zero audit result is currently downgraded to a workflow warning (the
  step ends with `|| echo "::warning ..."`) so registry outages never block a
  merge; read the warning annotation on the run when it appears.

---

## Local Pre-PR Verification in 30 Seconds

CI runs exactly these — run them before you push:

```bash
npm ci                        # only when package-lock.json changed
node scratch/secret-scan.mjs
node scratch/check-links.mjs
npm run test:unit
npm run lint
npm run build
```

The frequent loop while developing is the last three; the scans matter when
you touched dependencies, added files, or edited docs.

---

## Reading a Red Run

1. Open the **Actions** tab → the failed run → the failed job → the failed
   step name matches the gate list above.
2. Run that same gate locally (the commands are identical) and fix.
3. Push — the new run replaces the old one (same PR, same concurrency group).

## Related Documents

- [ISSUE_AND_PR_TEMPLATES.md](ISSUE_AND_PR_TEMPLATES.md) — the local checks in
  the PR checklist, and how to open the PR.
- [DEVELOPMENT.md](DEVELOPMENT.md) — scripts and local setup.
- [GIT_WORKFLOW.md](GIT_WORKFLOW.md) — branching and the fork workflow.
