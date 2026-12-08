<p align="right"><a href="Home"><img src="https://raw.githubusercontent.com/TheVicky1/Hema/main/public/hema-logo.png" alt="HEMA Logo" width="28" height="28" align="left" /></a> <a href="Home">Wiki Home</a> &gt; <strong>15. Contributing Guide</strong></p>

# Open Source Contributing Guide

We welcome contributors of all experience levels! **HEMA** is built to be an approachable, high-impact open-source project with fast maintainer reviews.

---

## 🎯 Finding Issues

- **Good First Issues:** [Browse open `good first issue` tasks](https://github.com/TheVicky1/Hema/labels/good%20first%20issue)
- **Up For Grabs:** [Browse `up-for-grabs` tasks](https://github.com/TheVicky1/Hema/labels/up-for-grabs)
- **Help Wanted:** [Browse `help wanted` features](https://github.com/TheVicky1/Hema/labels/help%20wanted)

---

## 🚀 8-Step Contribution Workflow

1. **Pick an open issue** and comment to claim it so work is not duplicated.
2. **Fork** [`TheVicky1/Hema`](https://github.com/TheVicky1/Hema) and clone your fork locally.
3. **Create a clean branch** from up-to-date `main` (`git checkout -b feat/your-feature`).
4. **Install dependencies** with `npm install` and run `npm run dev`.
5. **Make focused changes** matching the issue's acceptance criteria and existing CSS/accessibility tokens.
6. **Verify all checks locally** before pushing:
   ```bash
   npm run test:unit
   npm run lint
   npm run build
   node scratch/check-links.mjs
   ```
7. **Open a Pull Request** referencing `Closes #<issue-number>` in the description.
8. **Respond to review feedback** promptly; merged contributors are featured automatically in the **Contributors Hall of Fame** in `README.md` and `CONTRIBUTORS.md`!

---

**Keywords:** open source contributing, good first issue, hacktoberfest, React 19 PR workflow, first-time contributors, up-for-grabs.
