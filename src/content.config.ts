import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localized = z.object({
	en: z.string(),
	zh: z.string(),
});

const localizedList = z.object({
	en: z.array(z.string()),
	zh: z.array(z.string()),
});

const projects = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
	schema: ({ image }) => z.object({
		title: z.string(),
		year: z.number().int(),
		/** Last active year; omit for single-year projects. Use `ongoing` for current work. */
		endYear: z.number().int().optional(),
		ongoing: z.boolean().default(false),
		kind: z.enum(['app', 'game', 'tool']),
		status: z.enum(['active', 'archived', 'unfinished', 'private']),
		featured: z.boolean().default(false),
		order: z.number().default(100),
		emoji: z.string(),
		accent: z.string().default('#b794ff'),
		summary: localized,
		description: localized.optional(),
		highlights: localizedList.optional(),
		stack: z.array(z.string()).default([]),
		repo: z.string().optional(),
		repoLabel: localized.optional(),
		links: z.array(z.object({
			label: localized,
			url: z.string(),
			icon: z.enum(['download', 'globe', 'star', 'github']).default('globe'),
			primary: z.boolean().optional(),
		})).default([]),
		cover: image().optional(),
		coverAlt: localized.optional(),
		gallery: z.array(z.object({
			src: image(),
			caption: localized,
		})).default([]),
	}),
});

const blog = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
	}),
});

export const collections = { projects, blog };
