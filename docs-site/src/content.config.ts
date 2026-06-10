import { defineCollection } from 'astro:content';
import { docsSchema } from '@astrojs/starlight/schema';
import { projectDocsLoader } from './loaders/project-docs-loader';

export const collections = {
	docs: defineCollection({ loader: projectDocsLoader(), schema: docsSchema() }),
};
