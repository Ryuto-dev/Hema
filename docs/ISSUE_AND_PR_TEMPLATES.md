# Issue & Pull Request Guidelines

How to file an issue that gets fixed and open a pull request that gets merged
on Hema — what to include, what to check first, and what a clean PR looks like.

---

## Filing a Clear Issue

Hema ships two templates in `.github/ISSUE_TEMPLATE/`: **Bug Report** and
**Feature Request**. Pick the matching one — the title prefix (`[BUG]` /
`[FEAT]`) and labels are set by the template.

### Bug reports — `[BUG]`

A bug report is a reproduction recipe. The template asks for:

- **Describe the bug** — one or two sentences: what is wrong, and where
  (page, component, or screen).
- **To Reproduce** — numbered steps starting from a clean state:
  1. Go to `/donors`
  2. Filter by blood group `O-` and city `Mumbai`
  3. See error
  If a step depends on earlier state (a saved donor, a theme choice), say so.
- **Expected vs actual behavior** — what should have happened next to what
  actually happened. "It doesn't work" is not reproducible; "the count pill
  stays at 0 after filtering" is.
- **Screenshots / console logs** — a screenshot of the page plus the browser
  developer tools console is worth a dozen descriptions.
- **Environment context** — OS, browser and version, Node version
  (`node --version`).

Before filing, search existing issues (open and closed) for the same
symptom, and test on the latest `main` — a bug fixed an hour ago is a closed
issue.

### Feature requests — `[FEAT]`

- **The problem first**: what you were trying to do and where the app got in
  the way. The implementation can be discussed; the problem is the fixed
  point.
- **Proposed solution** — the behavior you expect, not just the UI change.
- **Alternatives considered** — anything you ruled out and why.

---

## Writing a Clean Pull Request

### 1. Branch from the latest `main`

A branch cut from another feature branch carries that branch's commits —
bundled, unrelated changes are the most common reason a PR cannot be merged
cleanly.

```bash
git checkout main && git pull origin main
git checkout -b feat/my-change
```

Keep one issue per branch. If you spot an unrelated fix on the way, open a
separate PR for it.

### 2. Link the issue

Reference the issue in the PR body so it links up and auto-closes on merge:

```text
Closes #123
```

Use `Closes`/`Fixes` for complete fixes, `Refs #123` when the PR is only part
of the work.

### 3. Run the local checks before opening

The PR checklist mirrors what CI runs:

```bash
npm run lint        # ESLint over src/
npm run build       # Vite production build
node scratch/check-links.mjs   # docs links resolve
npm run test:unit   # Node test suite
```

All four green means review starts at the diff, not at the build log.

### 4. Write the body for the reviewer

- **What changed** — file by file, one line each.
- **Why** — the issue link plus anything the issue does not say.
- **How to check** — the exact commands and the expected result.

### 5. After opening

- CI runs the same checks; a red ❌ means fix and push — the PR updates in place.
- Keep the PR in draft until it is ready for review.
- Respond to review comments with new commits (not force-pushes) while the
  PR is under review, so the discussion stays readable.

---

## Related Documents

- [GIT_WORKFLOW.md](GIT_WORKFLOW.md) — branch naming, commit messages, and the
  fork workflow.
- [CONTRIBUTING.md](CONTRIBUTING.md) — the full contribution process.
- [DEVELOPMENT.md](DEVELOPMENT.md) — local setup and the scripts behind the
  checks above.
