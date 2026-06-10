import { readFile } from 'node:fs/promises';
import { relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { glob, type Loader, type LoaderContext } from 'astro/loaders';
import matter from 'gray-matter';
import fg from 'fast-glob';

/**
 * External markdown sources outside `src/content/docs/`. Each entry's `base`
 * is resolved relative to the docs-site root (one level up = repo root).
 * `idPrefix` becomes both the entry ID prefix and the sidebar
 * `autogenerate` directory name in `astro.config.mjs`.
 */
const EXTERNAL_SOURCES: Array<{ base: string; idPrefix: string }> = [
	{ base: '../design/gdd', idPrefix: 'gdd' },
	{ base: '../design/ux', idPrefix: 'ux' },
	{ base: '../design/quick-specs', idPrefix: 'quick-specs' },
	{ base: '../docs/architecture', idPrefix: 'architecture' },
];

function toPosixRelative(from: string, to: string): string {
	return relative(from, to).split(sep).join('/');
}

/** CCGS templates start with `# Title` instead of YAML frontmatter — used as a fallback. */
function deriveTitle(content: string, fallbackSlug: string): string {
	const match = content.match(/^#\s+(.+?)\s*$/m);
	if (match?.[1]) return match[1].trim();
	const base = fallbackSlug.split('/').pop() ?? fallbackSlug;
	return base.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Finds the first real paragraph after the leading `# Title` and any
 * `> **Status**: ...` style metadata blockquote, for use as the page description.
 */
function deriveDescription(content: string): string | undefined {
	const lines = content.split('\n');
	let i = 0;
	if (/^#\s+/.test(lines[i] ?? '')) i++;
	for (; i < lines.length; i++) {
		const line = (lines[i] ?? '').trim();
		if (!line || line.startsWith('#') || line.startsWith('>')) continue;
		const paragraph: string[] = [];
		for (; i < lines.length; i++) {
			const l = (lines[i] ?? '').trim();
			if (!l) break;
			paragraph.push(l);
		}
		const text = paragraph
			.join(' ')
			.replace(/[*_`]/g, '')
			.replace(/\[(.+?)\]\(.+?\)/g, '$1');
		return text.length > 200 ? `${text.slice(0, 197).trimEnd()}...` : text;
	}
	return undefined;
}

/** Strips a leading `# Title` line so it isn't rendered twice (once as the page title, once in the body). */
function stripLeadingHeading(content: string): string {
	return content.replace(/^\s*#[^\n]*\n/, '');
}

/**
 * Loads the `docs` collection from `src/content/docs/` (site-authored pages, same
 * as Starlight's `docsLoader()`) plus read-only entries derived from the project's
 * `design/` and `docs/` directories (see EXTERNAL_SOURCES). External entries are
 * the single source of truth for design/architecture docs — this loader never
 * writes back to `design/` or `docs/`.
 *
 * Note: external sources are not file-watched, so `astro dev` won't hot-reload
 * when a GDD changes. Run `astro build` (or restart `astro dev`) to pick up changes.
 */
export function projectDocsLoader(): Loader {
	return {
		name: 'project-docs-loader',
		async load(context: LoaderContext) {
			const { store, config, parseData, renderMarkdown, generateDigest } = context;

			await glob({
				base: './src/content/docs',
				pattern: '**/[^_]*.{md,mdx}',
			}).load(context);

			const rootPath = fileURLToPath(config.root);

			for (const { base, idPrefix } of EXTERNAL_SOURCES) {
				const baseUrl = new URL(`${base}/`, config.root);
				const baseDir = fileURLToPath(baseUrl);

				const files = await fg('**/*.md', { cwd: baseDir });

				for (const relPath of files) {
					const fileUrl = new URL(relPath, baseUrl);
					const raw = await readFile(fileUrl, 'utf-8');
					const { data: frontmatter, content } = matter(raw);

					const slug = relPath.replace(/\.md$/, '');
					const id = `${idPrefix}/${slug}`;

					const title = frontmatter.title ?? deriveTitle(content, slug);
					const description = frontmatter.description ?? deriveDescription(content);

					const filePath = toPosixRelative(rootPath, fileURLToPath(fileUrl));

					const data = await parseData({
						id,
						data: { ...frontmatter, title, ...(description ? { description } : {}) },
						filePath,
					});

					const body = stripLeadingHeading(content);
					const rendered = await renderMarkdown(body, { fileURL: fileUrl });

					store.set({ id, data, body, filePath, digest: generateDigest(raw), rendered });
				}
			}
		},
	};
}
