import type { ZanWirItem } from '../types/content';
import { BAB_LIST, POPULAR_TAGS } from './babs';
import { BAB02_ACARA_ITEMS } from './bab02Acara';
import { ACARA_ITEMS } from './acaraTemplates';
import { ITEMS_PART_1 } from './itemsPart1';
import { ITEMS_PART_2 } from './itemsPart2';

export { BAB_LIST, POPULAR_TAGS };

const basePart1 = ITEMS_PART_1.filter(
  (item) => item.babCode !== 'BAB-03' && item.id !== 'bab02-lamaran-nikah-talqin-haul'
);

export const ZANWIR_ITEMS: ZanWirItem[] = [
  ...basePart1,
  ...BAB02_ACARA_ITEMS,
  ...ACARA_ITEMS,
  ...ITEMS_PART_2,
];

export function getItemById(id: string): ZanWirItem | undefined {
  return ZANWIR_ITEMS.find((item) => item.id === id);
}

export function getItemsByBab(babCode: string): ZanWirItem[] {
  return ZANWIR_ITEMS.filter((item) => item.babCode === babCode);
}
