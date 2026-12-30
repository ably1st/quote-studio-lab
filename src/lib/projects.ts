import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { t, type Category, type Lang } from '../i18n';

export type ProjectEntry = CollectionEntry<'projects'>;

// Every photo inside every project folder (any common format, any letter case).
const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/content/projects/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true },
);

type Photo = { name: string; image: ImageMetadata };

function photosFor(slug: string): { cover: ImageMetadata; share: ImageMetadata; gallery: Photo[] } {
  const prefix = `/src/content/projects/${slug}/`;
  const all: Photo[] = Object.entries(files)
    .filter(([path]) => path.startsWith(prefix))
    .map(([path, mod]) => ({
      name: path.slice(prefix.length).replace(/\.[^.]+$/, ''),
      image: mod.default,
    }));
  const cover = all.find((p) => p.name.toLowerCase() === 'cover');
  if (!cover) {
    throw new Error(
      `\n\n[Quote Studio Lab] The project folder "${slug}" has no cover photo.\n` +
        `Add a file named cover.jpg (or cover.png / cover.webp) inside src/content/projects/${slug}/\n`,
    );
  }
  // Optional share.jpg (1200×630) replaces the automatic crop in WhatsApp/X previews.
  const share = all.find((p) => p.name.toLowerCase() === 'share');
  const gallery = all
    .filter((p) => p !== cover && p !== share)
    .sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }));
  return { cover: cover.image, share: (share ?? cover).image, gallery };
}

/** Remove "TODO …" placeholder notes so they never appear on the site. */
export function clean(v: unknown): string | undefined {
  if (typeof v !== 'string') return undefined;
  const out = v.replace(/TODO[^.。\n]*\.?/g, '').replace(/\s{2,}/g, ' ').trim();
  return out || undefined;
}

/**
 * Pick the text for one language only — an English page never shows Arabic
 * and an Arabic page never shows English. If a field is empty in that language
 * it is simply hidden. Only required names (titles) fall back to the other language.
 */
export function pick(data: Record<string, unknown>, field: string, lang: Lang, fallback = false): string | undefined {
  const own = clean(data[`${field}_${lang}`]);
  if (own || !fallback) return own;
  return clean(data[`${field}_${lang === 'ar' ? 'en' : 'ar'}`]);
}

export type Project = {
  slug: string;
  entry: ProjectEntry;
  data: ProjectEntry['data'];
  categories: Category[];
  title: (lang: Lang) => string;
  cover: ImageMetadata;
  share: ImageMetadata;
  gallery: Photo[];
  experiment: boolean;
  /** What a photo shows, in one language (falls back to the title). */
  alt: (name: string, lang: Lang) => string;
};

export async function getProjects(): Promise<Project[]> {
  const entries = await getCollection('projects', ({ data }) => !data.draft);
  const list = entries.map((entry) => {
    const { cover, share, gallery } = photosFor(entry.id);
    return {
      slug: entry.id,
      entry,
      data: entry.data,
      categories: entry.data.categories as Category[],
      title: (lang: Lang) => pick(entry.data, 'title', lang, true)!,
      cover,
      share,
      gallery,
      experiment: entry.data.experiment,
      alt: (name: string, lang: Lang) => {
        const title = pick(entry.data, 'title', lang, true)!;
        const n = gallery.findIndex((g) => g.name === name);
        return clean(entry.data.alt[name]?.[lang]) ?? (n < 0 ? title : t(lang).imageOf(title, n + 2));
      },
    };
  });
  const yearNum = (y: number | 'TODO') => (typeof y === 'number' ? y : 0);
  // Sort: lab experiments last; then manual "order" first (smallest first), then newest year, then title.
  return list.sort((a, b) => {
    if (a.experiment !== b.experiment) return a.experiment ? 1 : -1;
    const oa = a.data.order ?? Infinity;
    const ob = b.data.order ?? Infinity;
    if (oa !== ob) return oa - ob;
    const ya = yearNum(a.data.year);
    const yb = yearNum(b.data.year);
    if (ya !== yb) return yb - ya;
    return a.title('en').localeCompare(b.title('en'));
  });
}
