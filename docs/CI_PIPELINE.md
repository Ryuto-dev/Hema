# CI Pipeline & Quality Gates

The workflows in `.github/workflows/` run on pushes to `main` and on pull
requests **targeting `main`** — a PR opened against another branch triggers
none of them. This guide says what each workflow does, where each check stops
short, and how to run the same checks locally in about 30 seconds before you
push.

---

## The Workflows

| Workflow file | Name | Runs on | What it does |
| ------------- | ---- | ------- | ------------ |
| `ci.yml` | Continuous Integration | push to `main`, PRs targeting `main` | The quality gates every PR to `main` must pass. |
| `dependency-audit.yml` | Dependency Security Audit | push to `main`, PRs targeting `main`, weekly schedule (Mondays 09:00 UTC) | Lockfile/dependency health check and a vulnerability report. |
| `sync-contributors.yml` | Sync Contributors | pushes to `main` (except README/CONTRIBUTORS-only), merged PRs, manual dispatch | Refreshes the contributors list in `README.md` / `CONTRIBUTORS.md` and commits it. |
| `welcome-contributor.yml` | Welcome First-Time Contributor | a PR opened by a first-time contributor | Posts a welcome message with getting-started links. |

Concurrent runs are deduplicated: `ci.yml` and `dependency-audit.yml` set
`concurrency` with `cancel-in-progress: true`, so a new push to the same PR
cancels the older run instead of queueing behind it.

---

## `ci.yml` — Quality Gates & Verification

One job on Node.js `20.x`, in this order:

1. **Clean install** — `npm ci` (exact lockfile, never a drifted `npm install`).
2. 🔒 **Zero-Secret Scan** — `node scratch/secret-scan.mjs` fails the build on
   any line matching one of its `secretPatterns`: names that contain `secret`
   or a private key, Git `ghp_` tokens, `sk-` keys, Google `AIza` keys, JWTs, and
   `-----BEGIN RSA/OPENSSH/EC/PGP PRIVATE KEY-----` headers. It is a
   pattern-based scan, not a guarantee of a secret-free tree: it skips
   `node_modules`, `dist`, `.git`, `.gemini`, `.system_generated`, binary
   extensions, `package-lock.json`, `pr30.html`, and everything under
   `scratch/extracted_*` or `scratch/cr_*`, and a key in a format none of those
   patterns describes (a bare `-----BEGIN PRIVATE KEY-----`, for example) will
   pass.
3. 🔗 **Markdown Relative Link Audit** — `node scratch/check-links.mjs` resolves
   every **inline** relative link in `README.md` and `docs/*.md`. It does not
   follow reference-style links (`[label][id]` definitions) or Markdown files
   elsewhere in the tree. A document that carries
   `<!-- link-audit: optional -->` has its findings reported as warnings
   instead of errors.
4. 🧪 **Unit Tests** — `npm run test:unit` (Node's built-in test runner).
5. 🧹 **ESLint Code Quality** — `npm run lint`.
6. 🏗️ **Vite Production Build** — `npm run build`.

A red ❌ on any gate fails the whole job. The order is deliberate: the clean
install comes first because everything after it needs `node_modules`, then the
cheap pattern scans run before the slower tests, lint and build.

---

## `dependency-audit.yml` — Dependency Security Audit

- `node scratch/check-dependency-health.mjs` — checks dependency health and
  that `package.json` and `package-lock.json` agree. **This step can fail the
  job.**
- `npm audit --audit-level=high` — reports high and critical vulnerabilities,
  but a non-zero result is downgraded to a workflow warning (the step ends with
  `|| echo "::warning ..."`), so it does not block a merge. Read the warning
  annotation on the run when it appears.

---

## Local Pre-PR Verification in 30 Seconds

CI runs exactly these — run them before you push:

```bash
npm ci                              # after package.json or package-lock.json changes
node scratch/secret-scan.mjs
node scratch/check-links.mjs
node scratch/check-dependency-health.mjs   # when dependencies changed
npm run test:unit
npm run lint
npm run build
```

`npm audit --audit-level=high` is worth running by hand when dependencies
changed; in CI it is the warning-only step described above, while the lockfile
health check before it can fail the run.

The frequent development loop is the last three; the scans matter when you
touched dependencies, added files, or edited docs.

---

## Reading a Red Run

1. Open the **Actions** tab → the failed run → the failed job → the failed
   step name matches the gate list above.
2. Run that same gate locally (the commands are identical) and fix.
3. Push — the new run replaces the old one (same PR, same concurrency group).

`sync-contributors.yml` and `welcome-contributor.yml` are event-driven and have
no matching local command: pushing another commit does not re-run them. If one
of them fails, fix the cause and re-run the failed workflow from the Actions
tab.

## Related Documents

- [ISSUE_AND_PR_TEMPLATES.md](ISSUE_AND_PR_TEMPLATES.md) — the local checks in
  the PR checklist, and how to open the PR.
- [DEVELOPMENT.md](DEVELOPMENT.md) — scripts and local setup.
- [GIT_WORKFLOW.md](GIT_WORKFLOW.md) — branching and the fork workflow.
