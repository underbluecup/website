import { getCollection, type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import { categoryEn } from './site.config';

export type Kind = 'works' | 'writing';
export type Entry = CollectionEntry<'works'> | CollectionEntry<'writing'>;

export interface Row {
  href: string;
  kind: Kind;
  date: Date;
  year: number;
  title: string;
  titleEn?: string;
  category: string;
  categoryEn?: string;
  cover?: string;
}

const published = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

export async function getEntries(kind: Kind) {
  const list = (await getCollection(kind, published)) as Entry[];
  return list.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function toRows(kind: Kind, entries: Entry[]): Promise<Row[]> {
  return Promise.all(
    entries.map(async (e) => ({
      href: `/${kind}/${e.id}/`,
      kind,
      date: e.data.date,
      year: e.data.date.getFullYear(),
      title: e.data.title,
      titleEn: e.data.titleEn,
      category: e.data.category,
      categoryEn: categoryEn[e.data.category],
      cover: e.data.cover ? (await getImage({ src: e.data.cover, width: 720 })).src : undefined,
    })),
  );
}

export const formatDate = (d: Date) =>
  `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;

export const kindLabel: Record<Kind, { ko: string; en: string }> = {
  works: { ko: '작업', en: 'Works' },
  writing: { ko: '글', en: 'Writing' },
};
