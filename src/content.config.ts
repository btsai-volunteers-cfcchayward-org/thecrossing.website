import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sermons = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/sermons' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    book: z.string().optional(),
    dateRange: z.string().optional(),
    description: z.string().optional(),
    coverImage: z.string(),
    featured: z.boolean().default(false),
    order: z.number().int(),
    legacyArchiveUrl: z.string().optional(),
    /** Weekly worship set list shown on the series page. */
    worship: z
      .object({
        weekLabel: z.string(),
        songs: z.array(z.object({ title: z.string(), key: z.string().optional() })),
        spotifyUrl: z.string().optional(),
      })
      .optional(),
    episodes: z.array(
      z.object({
        title: z.string(),
        speaker: z.string().optional(),
        date: z.string().optional(),
        scripture: z.string().optional(),
        youtubeId: z.string().optional(),
        /** Scheduled but not yet recorded: shown as a placeholder card in the video grid. */
        upcoming: z.boolean().optional(),
      })
    ).default([]),
  }),
});

export const collections = { sermons };
