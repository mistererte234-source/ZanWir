import type { ZanWirItem } from '../types/content';
import { BAB_LIST, POPULAR_TAGS } from './babs';
import { FAWATIH_ASLI_ITEMS } from './sabilulWadhihFawatih';
import { WAHBAH_WITIR_ITEMS } from './sabilulWadhihWahbah';
import { KHUTBAH_NIKAH_ASLI_ITEMS } from './sabilulWadhihKhutbah';
import { EXTRAS_ASLI_ITEMS } from './sabilulWadhihExtras';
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
  ...FAWATIH_ASLI_ITEMS,
  ...WAHBAH_WITIR_ITEMS,
  ...KHUTBAH_NIKAH_ASLI_ITEMS,
  ...EXTRAS_ASLI_ITEMS,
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
