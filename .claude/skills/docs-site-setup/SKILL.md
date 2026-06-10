---
name: docs-site-setup
description: "Verifies and repairs the docs-site/ Astro+Starlight scaffold, syncs its content-loader collections with the design/ and docs/ directory structure, and configures the GitHub Pages site/base URLs."
argument-hint: "[owner/repo]"
user-invocable: true
allowed-tools: Read, Glob, Grep, Bash, Write, Edit, AskUserQuestion
model: sonnet
---

Use this skill to (re)verify the documentation publishing pipeline: the
`docs-site/` Astro + Starlight project, its content-loader collections, the
`.github/workflows/deploy-docs.yml` GitHub Pages workflow, and the `site`/
`base` URLs. Run it once after initial setup, and again any time a new
top-level subdirectory is added under `design/` or `docs/` that should appear
on the docs site.

---

## Phase 1: Verify the Scaffold

Check that the following exist:

- `docs-site/package.json` (with `@astrojs/starlight` and `astro` dependencies)
- `docs-site/astro.config.mjs`
- `docs-site/src/content.config.ts`
- `docs-site/src/loaders/project-docs-loader.ts`
- `.github/workflows/deploy-docs.yml`

If any are missing, this is a fresh setup — recreate them following the
structure of `docs-site/src/loaders/project-docs-loader.ts` and
`.claude/agents/docs-publisher.md` (which documents the loader's design:
read-only collections sourced from `design/` and `docs/`, no content
duplication, `title`/`description` derived from markdown when frontmatter is
absent).

If `docs-site/node_modules/` is missing, run `npm install` inside `docs-site/`
(and `npm install` again if `package.json` was just created).

---

## Phase 2: Sync Content-Loader Collections

1. Read `EXTERNAL_SOURCES` in `docs-site/src/loaders/project-docs-loader.ts`.
2. List current top-level subdirectories under `design/` and `docs/`
   (e.g. `design/gdd`, `design/ux`, `design/quick-specs`, `design/narrative`,
   `design/levels`, `docs/architecture`).
3. For any subdirectory containing `.md` files that is **not** yet covered by
   `EXTERNAL_SOURCES`:
   - Propose adding an entry, e.g. `{ base: '../design/narrative', idPrefix: 'narrative' }`
   - Propose a matching sidebar group in `docs-site/astro.config.mjs`:
     `{ label: 'Narrative', items: [{ autogenerate: { directory: 'narrative' } }] }`
4. Show the proposed diff and ask: "May I add these to the loader and sidebar?"
   Only write after approval.

Do not remove existing `EXTERNAL_SOURCES` entries even if their directory is
currently empty — design docs may be added later.

---

## Phase 3: Configure `site` / `base`

Astro needs `site` (the GitHub Pages domain) and `base` (the path prefix) to
generate correct links and let the sitemap integration run.

1. If an argument was given (`owner/repo`), use it directly.
2. Otherwise, try `git remote get-url origin` and parse `owner/repo` from the
   URL (supports both `https://github.com/owner/repo.git` and
   `git@github.com:owner/repo.git`).
3. If neither is available, ask the user via `AskUserQuestion`:
   "What will the GitHub repo be called (owner/repo)? This is needed to
   generate correct links for GitHub Pages. You can skip this for now and
   re-run `/docs-site-setup` later."
4. If a value is obtained, update `docs-site/astro.config.mjs`:
   ```js
   site: 'https://<owner>.github.io',
   base: '/<repo>',
   ```
   Remove the `// TODO(docs-publisher):` placeholder comment once set.

---

## Phase 4: Build Verification

Run from `docs-site/`:

```
npm run build
```

- If it fails, show the error and propose a fix (common causes: a markdown
  file under an `EXTERNAL_SOURCES` directory with invalid frontmatter, or a
  broken relative link).
- If it succeeds, report the number of pages generated.

---

## Phase 5: GitHub Pages Reminder

If `site`/`base` were just configured (Phase 3), remind the user:

> "On GitHub, go to **Settings → Pages → Source** and select **GitHub
> Actions**. This can't be done via the CLI — it requires the repo to exist
> on GitHub first. Once enabled, pushing to `main` will build and publish the
> docs site automatically via `.github/workflows/deploy-docs.yml`."

---

## Phase 6: Next Steps

- Run `/publish-docs` before pushing changes that touch `design/`, `docs/`,
  or `docs-site/` to catch build errors early.
- `npm run dev` inside `docs-site/` starts a local preview server.
