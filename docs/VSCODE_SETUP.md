# VS Code Setup

A five-minute setup so Visual Studio Code matches Hema's ESLint rules and
formatting conventions, and the common loops (dev server, lint, tests) are one
keystroke away.

---

## Recommended Extensions

| Extension | ID | Why |
| --------- | -- | --- |
| ESLint | `dbaeumer.vscode-eslint` | Surfaces the same rule violations `npm run lint` reports, inline as you type. |
| Prettier | `esbenp.prettier-vscode` | Consistent formatting across contributors and editors. |
| Auto Rename Tag | `formulahendry.auto-rename-tag` | Renames both sides of a JSX tag at once. |
| Code Spell Checker | `streetsidesoftware.code-spell-checker` | Catches typos in comments and docs before CI does. |

Fastest way to install them all:

```bash
code --install-extension dbaeumer.vscode-eslint \
     --install-extension esbenp.prettier-vscode \
     --install-extension formulahendry.auto-rename-tag \
     --install-extension streetsidesoftware.code-spell-checker
```

(If `code` is not on your PATH, install the extensions through the Extensions
panel — search each ID.)

---

## Recommended Workspace Settings

Create `.vscode/settings.json` in the repo root:

```json
{
  "editor.formatOnSave": true,
  "files.eol": "\n",
  "eslint.validate": ["javascript", "javascriptreact"],
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  }
}
```

- `formatOnSave` + Prettier keep formatting out of review diffs.
- `files.eol: "\n"` keeps LF line endings identical on Windows, macOS and
  Linux — mixed endings are the noisiest kind of diff.
- `eslint.validate` scopes ESLint to the file types the repo uses, and the
  `codeActionsOnSave` entry applies ESLint's safe fixes on save.

---

## Useful Terminal Shortcuts

Open the integrated terminal (``Ctrl+` `` / ``Cmd+` ``):

| Task | Command |
| ---- | ------- |
| Dev server (hot reload) | `npm run dev` |
| Lint everything | `npm run lint` |
| Production build | `npm run build` |
| Unit tests | `npm run test:unit` |
| Pre-PR checklist | `npm run lint && npm run build && npm run test:unit` |

The same commands are what CI runs.

---

## Related Documents

- [DEVELOPMENT.md](DEVELOPMENT.md) — full local setup.
- [GIT_WORKFLOW.md](GIT_WORKFLOW.md) — branching and the fork workflow.
