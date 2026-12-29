import { DEFAULT_SETTINGS, type EventPlaylist, type ReaderSettings } from '../types/content';

const KEYS = {
  settings: 'zanwir.settings.v1',
  bookmarks: 'zanwir.bookmarks.v1',
  playlists: 'zanwir.playlists.v1',
  lastRead: 'zanwir.lastRead.v1',
};

const STARTER_PLAYLISTS: EventPlaylist[] = [
  {
    id: 'starter-4bulanan',
    name: 'Syukuran 4 Bulanan Kehamilan',
    description: 'Naskah utuh siap baca (Ngupati / Walimatul Hamli)',
    itemIds: [
      'bab03-walimatul-hamli-4bulan',
    ],
    updatedAt: Date.now(),
  },
  {
    id: 'starter-tahlil-haul',
    name: 'Tahlilan & Doa Wahbah (Asli Gresik)',
    description: 'Alur utuh: Pengantar, Tartibul Fawatih Asli, Tahlil & Doa Wahbah Asli (hal. 45–51)',
    itemIds: [
      'bab02-peringatan-kematian-haul',
      'sw-tartibul-fawatih-asli',
      'bab02-tahlil-doa-wahbah',
      'sw-doa-wahbah-asli',
    ],
    updatedAt: Date.now(),
  },
  {
    id: 'starter-syukuran-rumah',
    name: 'Syukuran Rumah Baru (Wakirah)',
    description: 'Naskah utuh siap baca dari salam pembuka sampai penutup',
    itemIds: [
      'bab03-syukuran-rumah-safar',
    ],
    updatedAt: Date.now(),
  },
];

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

export function loadSettings(): ReaderSettings {
  const saved = safeRead<Partial<ReaderSettings>>(KEYS.settings, {});
  return { ...DEFAULT_SETTINGS, ...saved };
}

export function saveSettings(settings: ReaderSettings): void {
  safeWrite(KEYS.settings, settings);
}

export function loadBookmarks(): string[] {
  return safeRead<string[]>(KEYS.bookmarks, ['bab02-tahlil-doa-wahbah', 'bab08-wirid-bada-shalat']);
}

export function saveBookmarks(ids: string[]): void {
  safeWrite(KEYS.bookmarks, ids);
}

export function loadPlaylists(): EventPlaylist[] {
  const saved = safeRead<EventPlaylist[] | null>(KEYS.playlists, null);
  if (!saved) return STARTER_PLAYLISTS;
  const oldIdx = saved.findIndex((pl) => pl.id === 'starter-4bulanan-berliana');
  if (oldIdx !== -1) {
    const copy = [...saved];
    copy[oldIdx] = STARTER_PLAYLISTS[0];
    return copy;
  }
  const has4Bulanan = saved.some((pl) => pl.id === 'starter-4bulanan');
  if (!has4Bulanan) {
    return [STARTER_PLAYLISTS[0], ...saved];
  }
  return saved;
}

export function savePlaylists(playlists: EventPlaylist[]): void {
  safeWrite(KEYS.playlists, playlists);
}

export function loadLastRead(): string | null {
  return safeRead<string | null>(KEYS.lastRead, null);
}

export function saveLastRead(itemId: string): void {
  safeWrite(KEYS.lastRead, itemId);
}
