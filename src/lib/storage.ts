import { DEFAULT_SETTINGS, type EventPlaylist, type ReaderSettings } from '../types/content';

const KEYS = {
  settings: 'zanwir.settings.v1',
  bookmarks: 'zanwir.bookmarks.v1',
  playlists: 'zanwir.playlists.v1',
  lastRead: 'zanwir.lastRead.v1',
};

const STARTER_PLAYLISTS: EventPlaylist[] = [
  {
    id: 'starter-4bulanan-berliana',
    name: 'Syukuran 4 Bulanan — Berliana Fika',
    description: 'Naskah utuh siap baca · Rabu, 30 Des 2026 · Ba‘da Isya · Griya Airlangga C12',
    itemIds: [
      'bab03-walimatul-hamli-4bulan',
    ],
    updatedAt: Date.now(),
  },
  {
    id: 'starter-tahlil-haul',
    name: 'Tahlilan & Doa Arwah',
    description: 'Urutan umum majelis tahlil & haul berbasis As-Sabilul Wadhih',
    itemIds: [
      'bab01-muqaddimah-adab',
      'bab02-tartibul-fawatih',
      'bab02-tahlil-doa-wahbah',
    ],
    updatedAt: Date.now(),
  },
  {
    id: 'starter-syukuran-rumah',
    name: 'Syukuran Rumah Baru',
    description: 'Pembuka, Tartibul Fawatih & doa menempati rumah baru',
    itemIds: [
      'bab01-muqaddimah-adab',
      'bab03-syukuran-rumah-safar',
      'bab02-tartibul-fawatih',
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
  const idx = saved.findIndex((pl) => pl.id === 'starter-4bulanan-berliana');
  if (idx === -1) {
    return [STARTER_PLAYLISTS[0], ...saved];
  }
  const existing = saved[idx];
  if (existing.itemIds.length === 3 && existing.itemIds[0] === 'bab01-muqaddimah-adab') {
    const copy = [...saved];
    copy[idx] = STARTER_PLAYLISTS[0];
    return copy;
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
