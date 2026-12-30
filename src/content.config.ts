/**
 * PROJECT FIELDS — this checks every project's index.md when the site builds.
 * If you make a typo (e.g. a wrong category name), the build stops and
 * tells you which project and which field is wrong.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryKeys } from './i18n';

const text = z.string().trim().min(1);
const optionalText = z.string().trim().optional().nullable().transform((v) => (v ? v : undefined));
const photoName = z.union([z.string(), z.number()]).transform((v) => String(v).padStart(2, '0'));

const projects = defineCollection({
  loader: glob({
    pattern: ['*/index.md', '!_*/**'],
    base: './src/content/projects',
    // The folder name becomes the web address: /work/<folder-name>/
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z
    .object({
      title_ar: text,
      title_en: optionalText,
      client_ar: optionalText,
      client_en: optionalText,
      year: z.union([z.number().int().min(1990).max(2100), z.literal('TODO')], {
        error: 'year must be a 4-digit year like 2025 (or the word TODO)',
      }),
      location_ar: optionalText,
      location_en: optionalText,
      categories: z
        .array(z.enum(categoryKeys as [string, ...string[]], {
          error: `each category must be one of: ${categoryKeys.join(', ')}`,
        }))
        .min(1, 'add at least one category'),
      area_ar: optionalText,
      area_en: optionalText,
      duration_ar: optionalText,
      duration_en: optionalText,
      did_ar: optionalText,
      did_en: optionalText,
      scope_ar: optionalText,
      scope_en: optionalText,
      materials_ar: optionalText,
      materials_en: optionalText,
      dimensions_ar: optionalText,
      dimensions_en: optionalText,
      /** Furniture & Products: edition or availability */
      edition_ar: optionalText,
      edition_en: optionalText,
      summary_ar: optionalText,
      summary_en: optionalText,
      /** Optional: text for Google and link previews (about 160 characters); empty = start of the summary */
      meta_ar: optionalText,
      meta_en: optionalText,
      featured: z.boolean().nullable().optional().transform((v) => v ?? false),
      order: z.number().optional().nullable(),
      photo_credit: optionalText,
      draft: z.boolean().nullable().optional().transform((v) => v ?? false),
      /** Optional: which part of the cover the Work grid keeps, e.g. "50% 20%" (across, down) */
      focus: optionalText,
      /** Optional: workshop photos, grouped under "In the making" */
      making: z.array(photoName).nullable().optional().transform((v) => v ?? []),
      /** Optional: what each photo shows, e.g.  alt: { "01": { en: "…", ar: "…" } } */
      alt: z.record(photoName, z.object({ en: optionalText, ar: optionalText }).strict()).nullable().optional().transform((v) => v ?? {}),
      /** Optional: photos to show side by side, e.g.  pairs: [["01", "02"]] */
      pairs: z.array(z.tuple([photoName, photoName])).nullable().optional().transform((v) => v ?? []),
    })
    .strict(),
});

const team = defineCollection({
  loader: glob({
    pattern: ['*/index.md', '!_*/**'],
    base: './src/content/team',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z
    .object({
      name_ar: text,
      name_en: optionalText,
      role_ar: optionalText,
      role_en: optionalText,
      bio_ar: optionalText,
      bio_en: optionalText,
      links: z.array(z.object({ label_ar: text, label_en: text, url: z.url() })).nullable().optional().transform((v) => v ?? []),
      order: z.number().optional().nullable(),
      draft: z.boolean().nullable().optional().transform((v) => v ?? false),
    })
    .strict(),
});

export const collections = { projects, team };
