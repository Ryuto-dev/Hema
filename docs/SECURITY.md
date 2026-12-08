# Security Policy for Hema

The Hema project takes security and data integrity seriously.

---

## Supported Versions

Only the latest version of the `main` branch is actively supported with security updates.

| Version | Supported |
| :--- | :--- |
| `0.0.0` (main branch) | :white_check_mark: Yes |
| Older commits / forks | :x: No |

---

## Reporting a Vulnerability

If you discover a potential security vulnerability in Hema, please **DO NOT** open a public issue.

Instead, please report security concerns directly to the project maintainer:
- **Maintainer**: `@TheVicky1` via GitHub.

Include as much details as possible:
- Steps to reproduce the issue
- Affected components or dependencies
- Potential impact

We will evaluate the report and respond promptly.

---

## Secret Safety & Privacy Guidelines

- Hema is a client-side web application. Never hardcode API keys, credentials, or private access tokens into source code or committed `.env` files.
- Always check `.gitignore` before committing configuration files.

---

## Client-Side Data Hygiene Checklist

HEMA is privacy-by-design: donors register real contact details, and none of
that PII may leak into public views, third-party tabs, or storage that fails
open. Reviewers and contributors check every UI-affecting PR against this list.

### PII Minimization

- [ ] **No raw phone numbers or personal e-mails on public views.** `DonorCard`
      and `DonorModal` show a donor's name, blood group, city, and
      availability only — contact details stay behind the request flow, and
      the modal's summary is what the user copies, not a contact dump.
- [ ] **Aggregate before you display.** Counts ("O- available in Mumbai"),
      not rows. A breakdown that lets a reader reconstruct individuals is a
      row.
- [ ] **Demo data stays synthetic.** Seed data uses fictional names and
      `jsonplaceholder`-shaped records; never paste a real donor record into
      fixtures or stories.

### Safe External Anchors

- [ ] **Every `target="_blank"` pairs with `rel="noopener noreferrer"`.**
      Without it the opened page gets a `window.opener` handle to this app.
      `src/components/Footer.jsx` is the pattern to copy.

### Storage Resilience

- [ ] **Wrap `localStorage` / `sessionStorage` reads and writes in
      `try/catch`.** Restricted environments (private mode, embedded webviews,
      storage quotas) throw. `DonorContext.jsx` (`readSavedIds`, the theme
      effect in `App.jsx`) and the group-preference reads in `DonorsPage.jsx`
      are the patterns: catch, fall back to the default, keep rendering.

### No Dangerous HTML

- [ ] **Never use `dangerouslySetInnerHTML`.** React escapes interpolated
      values by default; there is currently no raw-HTML sink in `src/`, and a
      PR that adds one needs an explicit sanitization argument in its
      description.
- [ ] **Treat URL query parameters as untrusted input** (see the `?group=`
      reads in `DonorsPage.jsx`) — validate against an allowlist before use,
      never interpolate them into markup.

### Reporting

Anything that looks like a real data leak goes through
[Reporting a Vulnerability](#reporting-a-vulnerability) above — not a public
issue.
