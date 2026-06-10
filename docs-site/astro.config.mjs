// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://Facundo-Villafane.github.io',
	base: '/PLAT-m2',
	integrations: [
		starlight({
			title: 'Plataformero Docs',
			sidebar: [
				{ label: 'Game Design', items: [{ autogenerate: { directory: 'gdd' } }] },
				{ label: 'UX', items: [{ autogenerate: { directory: 'ux' } }] },
				{ label: 'Quick Specs', items: [{ autogenerate: { directory: 'quick-specs' } }] },
				{ label: 'Architecture', items: [{ autogenerate: { directory: 'architecture' } }] },
			],
		}),
	],
});
