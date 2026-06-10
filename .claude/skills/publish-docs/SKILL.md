---
name: publish-docs
description: "Validates that docs-site/ builds cleanly and reports which design/architecture documents are new or changed and where they'll appear on the published docs site. Run before pushing to main."
argument-hint: ""
user-invocable: true
allowed-tools: Read, Glob, Bash
context: |
  !git status --porcelain -- design docs docs-site 2>/dev/null
  !git diff --name-only HEAD -- design docs 2>/dev/null
model: haiku
---

Use this skill before pushing changes that touch `design/`, `docs/`, or
`docs-site/`. It does not push or commit anything — it only validates the
build and reports what would change on the published docs site.

---

## Phase 1: Build Check

Run from `docs-site/`:

```
npm run build
```

- If `docs-site/node_modules/` doesn't exist, run `npm install` first.
- If the build fails, show the relevant error output. Common causes:
  - A new `.md` file under one of the loader's `EXTERNAL_SOURCES` directories
    (`design/gdd`, `design/ux`, `design/quick-specs`, `docs/architecture`)
    with malformed frontmatter
  - A broken relative link or image reference
- Verdict: **BUILD FAILED** (with the error) or **BUILD OK** (with page count).

---

## Phase 2: Changed Docs Report

Using the `git status`/`git diff` output provided in context, list files
under `design/**` and `docs/**` that are new, modified, or deleted.

For each changed `.md` file, map it to its published location based on
`docs-site/src/loaders/project-docs-loader.ts`'s `EXTERNAL_SOURCES`:

| Source path | Published path |
|---|---|
| `design/gdd/<name>.md` | `/gdd/<name>/` |
| `design/ux/<name>.md` | `/ux/<name>/` |
| `design/quick-specs/<name>.md` | `/quick-specs/<name>/` |
| `docs/architecture/<name>.md` | `/architecture/<name>/` |

If a changed `.md` file is under a `design/` or `docs/` subdirectory **not**
listed in `EXTERNAL_SOURCES` (e.g. `design/narrative/`), flag it:

> "`design/narrative/intro.md` changed but `narrative` isn't a published
> collection yet. Run `/docs-site-setup` to add it."

---

## Phase 3: Output

```markdown
# Docs Publish Check

**Build**: [OK | FAILED]

## Changed docs
- [path] -> [published path]
- ...

## Not yet published
- [path] -- run /docs-site-setup to add `[directory]` as a collection
```

---

## Phase 4: Next Steps

If the build is OK: "Push to `main` to publish these changes — the
`deploy-docs` GitHub Actions workflow will build and deploy `docs-site/`
automatically (requires GitHub Pages → Source: GitHub Actions to be enabled
once)."

If the build failed: fix the reported issue and re-run `/publish-docs`.
