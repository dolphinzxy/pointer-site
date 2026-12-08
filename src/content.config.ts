import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
	loader: glob({ base: './src/content/notes', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		course: z.string(),
		tags: z.array(z.string()).default([]),
		sourceUrl: z.string().url().optional(),
	}),
});

const materials = defineCollection({
	loader: glob({ base: './src/content/materials', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		course: z.string(),
		courseSlug: z.string(),
		category: z.string(),
		year: z.number().nullable(),
		originalName: z.string(),
		fileUrl: z.string(),
		previewUrl: z.string(),
		fileFormat: z.string(),
		pageCount: z.number().nullable(),
		textMode: z.enum(['full', 'pdf-image', 'none']),
		knowledgeTags: z.array(z.string()).default([]),
	}),
});

export const collections = { notes, materials };
