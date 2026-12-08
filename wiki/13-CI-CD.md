<p align="right"><a href="Home"><img src="https://raw.githubusercontent.com/TheVicky1/Hema/main/public/hema-logo.png" alt="HEMA Logo" width="28" height="28" align="left" /></a> <a href="Home">Wiki Home</a> &gt; <strong>13. CI/CD Pipelines</strong></p>

# CI/CD Pipelines & GitHub Actions

Every pull request targeting `main` runs automated **GitHub Actions** quality gates on `ubuntu-latest` (`Node.js 20.x`) before merge.

---

## ⚙️ Active Workflows (`.github/workflows/`)

| Workflow | Trigger | Purpose |
| :--- | :--- | :--- |
| **`ci.yml`** | `push` / `pull_request` on `main` | Runs `secret-scan.mjs`, `check-links.mjs`, `npm run test:unit`, `npm run lint`, and `npm run build` |
| **`dependency-audit.yml`** | PRs / schedule | Audits `package.json` and `package-lock.json` health & vulnerabilities |
| **`sync-contributors.yml`** | `push` to `main` / manual | Updates the Contributors Hall of Fame in `README.md` and `CONTRIBUTORS.md` |
| **`welcome-contributor.yml`** | First-time PR opened | Welcomes first-time open-source contributors automatically |

---

**Keywords:** GitHub Actions CI/CD, automated quality gates, Node 20 CI, ESLint, Vite build verification, open source automation.
