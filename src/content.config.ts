import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { BLOG_CATEGORIES } from './data/blogCategories';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			seoTitle: z.string().optional(),
			summary: z.string().optional(),
			heroAlt: z.string().optional(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			reviewedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			heroImageOrigin: z.boolean().default(false),
			tags: z.array(z.string()).default([]),
			category: z.enum(BLOG_CATEGORIES),
			author: z.string().default('杨东波'),
			references: z.array(z.string().url()).default([]),
			slug: z.string().min(1),
		}),
});

export const collections = { blog };
