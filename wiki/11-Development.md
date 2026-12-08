<p align="right"><a href="Home"><img src="https://raw.githubusercontent.com/TheVicky1/Hema/main/public/hema-logo.png" alt="HEMA Logo" width="28" height="28" align="left" /></a> <a href="Home">Wiki Home</a> &gt; <strong>11. Local Development Guide</strong></p>

# Local Development Guide

**HEMA** requires **zero database setup** and **zero environment secrets**. You can clone, install, and run the development server locally in under 60 seconds.

---

## 🛠️ Prerequisites

- **Node.js 20.x+** (matching `.github/workflows/ci.yml`)
- **npm 10.x+**
- **Git**

---

## 🚀 Quick Start

```bash
# 1. Clone your fork
git clone https://github.com/<your-username>/Hema.git
cd Hema

# 2. Install dependencies
npm install

# 3. Start Vite dev server (HMR)
npm run dev
```

---

## 📜 Available npm Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite 7 development server with sub-50ms Hot Module Replacement (HMR) |
| `npm run test:unit` | Run all 46+ Node built-in unit & behavioural tests (`node --test`) |
| `npm run lint` | Run ESLint 9 across all `.js` and `.jsx` files (`eslint .`) |
| `npm run build` | Compile optimized, code-split production bundle into `dist/` |
| `npm run preview` | Preview the compiled production build locally |

---

**Keywords:** React 19 local setup, Vite 7 dev server, npm scripts, Node.js 20, zero-database frontend development.
