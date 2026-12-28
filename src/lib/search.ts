import MiniSearch from 'minisearch';
import { ZANWIR_ITEMS } from '../data';
import type { ZanWirItem } from '../types/content';

interface IndexedDoc {
  id: string;
  babCode: string;
  babTitle: string;
  titleId: string;
  titleAr: string;
  summary: string;
  tagsText: string;
  sectionsText: string;
}

const docs: IndexedDoc[] = ZANWIR_ITEMS.map((item) => ({
  id: item.id,
  babCode: item.babCode,
  babTitle: item.babTitle,
  titleId: item.titleId,
  titleAr: item.titleAr,
  summary: item.summary,
  tagsText: item.tags.join(' '),
  sectionsText: item.sections.map((s) => `${s.label} ${s.latin} ${s.translation}`).join(' '),
}));

const miniSearch = new MiniSearch<IndexedDoc>({
  fields: ['babCode', 'babTitle', 'titleId', 'titleAr', 'summary', 'tagsText', 'sectionsText'],
  storeFields: ['id'],
  searchOptions: {
    prefix: true,
    fuzzy: 0.2,
    boost: {
      titleId: 4,
      tagsText: 3,
      babCode: 3,
      babTitle: 2,
      summary: 1.5,
      titleAr: 2,
      sectionsText: 1,
    },
  },
});

miniSearch.addAll(docs);

const itemMap = new Map<string, ZanWirItem>(ZANWIR_ITEMS.map((item) => [item.id, item]));

export function searchItems(query: string, tag: string): ZanWirItem[] {
  const q = query.trim();
  let pool: ZanWirItem[];

  if (!q) {
    pool = ZANWIR_ITEMS;
  } else {
    const results = miniSearch.search(q);
    pool = results
      .map((r) => itemMap.get(r.id as string))
      .filter((item): item is ZanWirItem => Boolean(item));
  }

  if (tag && tag !== 'semua') {
    const t = tag.toLowerCase();
    pool = pool.filter((item) => item.tags.some((it) => it.toLowerCase() === t));
  }

  return pool;
}
