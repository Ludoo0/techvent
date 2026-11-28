import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { areaKeys } from './data/areas';

const techvent = z.object({
	day: z.number().int().min(1).max(24),
	area: z.enum(areaKeys),
	summary: z.string(),
	duration: z.number().int().default(30),
	platformPiece: z.string().optional(),
	prerequisites: z.array(z.number().int()).default([]),
	options: z.array(z.enum(['ai', 'hw', 'host', 'shell'])).default([]),
	status: z.enum(['draft', 'ready']).default('draft'),
});

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({ extend: z.object({ techvent: techvent.optional() }) }),
	}),
};
