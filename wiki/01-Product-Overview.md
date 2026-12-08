<p align="right"><a href="Home"><img src="https://raw.githubusercontent.com/TheVicky1/Hema/main/public/hema-logo.png" alt="HEMA Logo" width="28" height="28" align="left" /></a> <a href="Home">Wiki Home</a> &gt; <strong>01. Product Overview</strong></p>

# Product Overview & Humanitarian Vision

**HEMA** is an open-source **community blood donor finder** built with **React 19**, **Vite 7**, and **React Router v7** to demonstrate human-centric healthcare web engineering, zero-barrier donor discovery, and accessible emergency UX.

---

## 🎯 Mission Statement

Eliminate avoidable friction during urgent blood matching by providing a fast, transparent, WCAG 2.1 AA accessible interface that connects compatible blood donors with patients and hospital coordinators in seconds.

---

## 👥 Core Personas

### 1. Emergency Recipient / Family Coordinator
- **Context:** Seeking compatible blood units for surgery, trauma, or urgent medical treatment.
- **Pain Points:** Fragmented spreadsheets, stale availability, confusing ABO/Rh blood compatibility rules.
- **HEMA Solution:** Instant client-side filtering by blood group, **Include Compatible** matching, city search (`/` or `Ctrl+K`), live per-group donor counts, shareable URL filters, and a `localStorage`-persisted **Saved** shortlist.

### 2. Volunteer Blood Donor
- **Context:** Community member checking eligibility and registering to donate blood.
- **Pain Points:** Unclear eligibility requirements, privacy concerns, slow registration forms.
- **HEMA Solution:** Interactive 4-point **Eligibility Quick-Check** on `/how-it-works`, accessible donor registration on `/become-donor`, and privacy-first cards that omit raw phone/email details from public listings.

### 3. Open Source Contributor
- **Context:** Frontend engineer, QA tester, or technical writer looking for high-impact open-source issues.
- **Pain Points:** Heavy database setup, flaky toolchains, unreviewed PRs.
- **HEMA Solution:** Zero-database local setup (`npm install && npm run dev`), 46+ fast Node built-in unit tests (`npm run test:unit`), automated CI quality gates, and curated `good first issue` tasks.

---

**Keywords:** open source blood donor platform, React 19 healthcare app, emergency blood matching UX, accessibility, zero-friction donor discovery.
