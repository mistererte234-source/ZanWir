import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Bookmark,
  Check,
  ChevronRight,
  ListMusic,
  Search,
  SlidersHorizontal,
  WifiOff,
  X,
} from 'lucide-react';
import { BAB_LIST, POPULAR_TAGS, ZANWIR_ITEMS, getItemById } from './data';
import { searchItems } from './lib/search';
import {
  loadBookmarks,
  loadLastRead,
  loadPlaylists,
  loadSettings,
  saveBookmarks,
  saveLastRead,
  savePlaylists,
  saveSettings,
} from './lib/storage';
import type { EventPlaylist, ReaderSettings, ZanWirItem } from './types/content';
import { BabIcon } from './components/BabIcon';
import { FooterWatermark } from './components/FooterWatermark';
import { PlaylistsView } from './components/PlaylistsView';
import { PrintDocument } from './components/PrintDocument';
import { ReaderView } from './components/ReaderView';
import { SettingsSheet } from './components/SettingsSheet';
import { SplashScreen } from './components/SplashScreen';

type MainTab = 'beranda' | 'bookmark' | 'antrean';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function App() {
  const [settings, setSettings] = useState<ReaderSettings>(() => loadSettings());
  const [bookmarks, setBookmarks] = useState<string[]>(() => loadBookmarks());
  const [playlists, setPlaylists] = useState<EventPlaylist[]>(() => loadPlaylists());
  const [lastReadId, setLastReadId] = useState<string | null>(() => loadLastRead());

  const [tab, setTab] = useState<MainTab>('beranda');
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState('semua');
  const [selectedBab, setSelectedBab] = useState<string | null>(null);

  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const [activeSequence, setActiveSequence] = useState<{ name: string; ids: string[] } | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [printPayload, setPrintPayload] = useState<{ title: string; items: ZanWirItem[] } | null>(null);
  const [isOnline, setIsOnline] = useState(() => (typeof navigator !== 'undefined' ? navigator.onLine : true));
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showSplash, setShowSplash] = useState(true);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const goHome = () => {
    setActiveItemId(null);
    setActiveSequence(null);
    setTab('beranda');
    setQuery('');
    setActiveTag('semua');
    setSelectedBab(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sync theme to <html data-theme="..."> and meta theme-color
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute(
        'content',
        settings.theme === 'dark' ? '#0f1311' : settings.theme === 'sepia' ? '#f4ecd8' : '#faf9f6'
      );
    }
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    saveBookmarks(bookmarks);
  }, [bookmarks]);

  useEffect(() => {
    savePlaylists(playlists);
  }, [playlists]);

  // Network status & PWA install prompt listener
  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    const onInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    window.addEventListener('beforeinstallprompt', onInstall);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('beforeinstallprompt', onInstall);
    };
  }, []);

  const updateSettings = (patch: Partial<ReaderSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleInstallPwa = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    setInstallPrompt(null);
  };

  const openItem = (id: string, sequence?: { name: string; ids: string[] } | null) => {
    setActiveItemId(id);
    setActiveSequence(sequence ?? null);
    setLastReadId(id);
    saveLastRead(id);
  };

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => (prev.includes(id) ? prev.filter((b) => b !== id) : [id, ...prev]));
  };

  const toggleItemInPlaylist = (playlistId: string, itemId: string) => {
    setPlaylists((prev) =>
      prev.map((pl) => {
        if (pl.id !== playlistId) return pl;
        const exists = pl.itemIds.includes(itemId);
        return {
          ...pl,
          itemIds: exists ? pl.itemIds.filter((x) => x !== itemId) : [...pl.itemIds, itemId],
          updatedAt: Date.now(),
        };
      })
    );
  };

  const createPlaylist = (name: string, description = '', initialItemId?: string) => {
    const newPl: EventPlaylist = {
      id: `pl-${Date.now()}`,
      name,
      description,
      itemIds: initialItemId ? [initialItemId] : [],
      updatedAt: Date.now(),
    };
    setPlaylists((prev) => [newPl, ...prev]);
  };

  const deletePlaylist = (id: string) => {
    setPlaylists((prev) => prev.filter((pl) => pl.id !== id));
  };

  const movePlaylistItem = (playlistId: string, index: number, direction: -1 | 1) => {
    setPlaylists((prev) =>
      prev.map((pl) => {
        if (pl.id !== playlistId) return pl;
        const nextIndex = index + direction;
        if (nextIndex < 0 || nextIndex >= pl.itemIds.length) return pl;
        const copy = [...pl.itemIds];
        const [moved] = copy.splice(index, 1);
        copy.splice(nextIndex, 0, moved);
        return { ...pl, itemIds: copy, updatedAt: Date.now() };
      })
    );
  };

  const removePlaylistItem = (playlistId: string, itemId: string) => {
    setPlaylists((prev) =>
      prev.map((pl) =>
        pl.id === playlistId
          ? { ...pl, itemIds: pl.itemIds.filter((x) => x !== itemId), updatedAt: Date.now() }
          : pl
      )
    );
  };

  const triggerPrint = (title: string, items: ZanWirItem[]) => {
    setPrintPayload({ title, items });
    requestAnimationFrame(() => {
      setTimeout(() => window.print(), 80);
    });
  };

  // Filtered search results
  const filteredItems = useMemo(() => {
    const base = searchItems(query, activeTag);
    if (selectedBab) {
      return base.filter((i) => i.babCode === selectedBab);
    }
    return base;
  }, [query, activeTag, selectedBab]);

  const bookmarkedItems = useMemo(
    () => bookmarks.map((id) => getItemById(id)).filter((i): i is ZanWirItem => Boolean(i)),
    [bookmarks]
  );

  const lastReadItem = lastReadId ? getItemById(lastReadId) : undefined;
  const activeItem = activeItemId ? getItemById(activeItemId) : undefined;

  // Compute Prev / Next navigation for Reader
  const readerNav = useMemo(() => {
    if (!activeItem) return { prev: undefined, next: undefined, label: undefined };
    const seqIds = activeSequence ? activeSequence.ids : ZANWIR_ITEMS.map((i) => i.id);
    const idx = seqIds.indexOf(activeItem.id);
    if (idx === -1) return { prev: undefined, next: undefined, label: undefined };
    const prevId = idx > 0 ? seqIds[idx - 1] : undefined;
    const nextId = idx < seqIds.length - 1 ? seqIds[idx + 1] : undefined;
    const label = activeSequence
      ? `${activeSequence.name} (${idx + 1}/${seqIds.length})`
      : `${idx + 1}/${seqIds.length}`;
    return {
      prev: prevId ? () => openItem(prevId, activeSequence) : undefined,
      next: nextId ? () => openItem(nextId, activeSequence) : undefined,
      label,
    };
  }, [activeItem, activeSequence]);

  const isFiltering = Boolean(query.trim() || activeTag !== 'semua' || selectedBab);

  // If inside ReaderView
  if (activeItem) {
    return (
      <>
        <ReaderView
          item={activeItem}
          settings={settings}
          isBookmarked={bookmarks.includes(activeItem.id)}
          playlists={playlists}
          sequenceLabel={readerNav.label}
          onBack={() => {
            setActiveItemId(null);
            setActiveSequence(null);
          }}
          onGoHome={goHome}
          onToggleBookmark={toggleBookmark}
          onUpdateSettings={updateSettings}
          onOpenSettings={() => setSettingsOpen(true)}
          onPrev={readerNav.prev}
          onNext={readerNav.next}
          onToggleItemInPlaylist={toggleItemInPlaylist}
          onCreatePlaylistWithItem={(name, itemId) => createPlaylist(name, '', itemId)}
          onPrintSingle={(it) => triggerPrint(`${it.babCode} — ${it.titleId}`, [it])}
        />
        <SettingsSheet
          open={settingsOpen}
          settings={settings}
          canInstallPwa={Boolean(installPrompt)}
          onClose={() => setSettingsOpen(false)}
          onUpdate={updateSettings}
          onInstallPwa={() => void handleInstallPwa()}
        />
        <PrintDocument
          title={printPayload?.title ?? activeItem.titleId}
          items={printPayload?.items ?? [activeItem]}
        />
        {showSplash && <SplashScreen onDone={() => setShowSplash(false)} />}
      </>
    );
  }

  return (
    <div className="min-h-screen pb-28 no-print">
      {showSplash && <SplashScreen onDone={() => setShowSplash(false)} />}
      {/* Sticky Translucent App Header */}
      <header className="sticky top-0 z-20 glass border-b pt-safe">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={goHome}
            className="pressable flex items-center gap-3 min-w-0 text-left rounded-2xl py-1 pr-2 -ml-1"
            title="Kembali ke Dashboard Awal"
            aria-label="Kembali ke Dashboard Awal"
          >
            <img
              src="/logo-mark.webp"
              alt="ZanWir Logo"
              className="w-10 h-10 rounded-xl object-contain shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-[18px] font-bold tracking-tight leading-none">ZanWir</h1>
                {!isOnline && (
                  <span
                    className="inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-full border"
                    style={{
                      color: 'var(--gold)',
                      background: 'var(--gold-soft)',
                      borderColor: 'var(--gold-border)',
                    }}
                  >
                    <WifiOff className="w-2.5 h-2.5" />
                    Offline
                  </span>
                )}
              </div>
              <p className="text-[11px] truncate mt-0.5" style={{ color: 'var(--muted)' }}>
                Panduan Majelis &amp; Wirid · As-Sabilul Wadhih
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="pressable w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0"
            style={{
              background: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--text-soft)',
            }}
            aria-label="Pengaturan tampilan"
          >
            <SlidersHorizontal className="w-[18px] h-[18px]" />
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 pt-4">
        {tab === 'beranda' && (
          <div className="space-y-5 animate-fade-up">
            {/* Search Bar */}
            <div className="relative">
              <Search
                className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--muted)' }}
              />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari bab, doa, tahlil, bilal, qunut..."
                className="w-full h-12 pl-10 pr-10 rounded-2xl text-sm border outline-none transition-colors"
                style={{
                  background: 'var(--surface)',
                  borderColor: query ? 'var(--accent-border)' : 'var(--border)',
                  color: 'var(--text)',
                }}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="w-8 h-8 rounded-full flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--muted)' }}
                  aria-label="Hapus pencarian"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Horizontal Tag Filter Chips */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-0.5">
              {POPULAR_TAGS.map((tag) => {
                const active = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      setActiveTag(tag);
                      setSelectedBab(null);
                    }}
                    className="pressable h-8 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap border shrink-0"
                    style={{
                      background: active ? 'var(--accent)' : 'var(--surface)',
                      color: active ? 'var(--accent-ink)' : 'var(--text-soft)',
                      borderColor: active ? 'var(--accent)' : 'var(--border)',
                    }}
                  >
                    {tag === 'semua' ? 'Semua' : `#${tag}`}
                  </button>
                );
              })}
            </div>

            {/* Continue Reading Banner (only when not actively searching) */}
            {!isFiltering && lastReadItem && (
              <button
                type="button"
                onClick={() => openItem(lastReadItem.id)}
                className="pressable w-full rounded-3xl p-4 border text-left flex items-center justify-between gap-3"
                style={{
                  background: 'linear-gradient(135deg, var(--surface) 0%, var(--surface-2) 100%)',
                  borderColor: 'var(--gold-border)',
                }}
              >
                <div className="min-w-0">
                  <span
                    className="font-mono-code text-[10px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--gold)' }}
                  >
                    Lanjutkan Baca · {lastReadItem.babCode}
                  </span>
                  <p className="text-[15px] font-bold truncate mt-0.5">{lastReadItem.titleId}</p>
                  <p className="text-xs truncate mt-0.5" style={{ color: 'var(--muted)' }}>
                    {lastReadItem.summary}
                  </p>
                </div>
                <span
                  className="w-9 h-9 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <ChevronRight className="w-5 h-5" />
                </span>
              </button>
            )}

            {/* Filtered Results View */}
            {isFiltering ? (
              <section className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold">
                    {selectedBab ? `${selectedBab}` : 'Hasil Pencarian'}{' '}
                    <span className="font-mono-code text-xs font-normal" style={{ color: 'var(--muted)' }}>
                      ({filteredItems.length})
                    </span>
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setActiveTag('semua');
                      setSelectedBab(null);
                    }}
                    className="text-xs font-semibold"
                    style={{ color: 'var(--accent)' }}
                  >
                    Reset Filter
                  </button>
                </div>

                {filteredItems.length === 0 ? (
                  <div
                    className="rounded-3xl p-8 border text-center"
                    style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
                  >
                    <p className="text-sm font-semibold mb-1">Tidak ditemukan</p>
                    <p className="text-xs" style={{ color: 'var(--muted)' }}>
                      Coba kata kunci lain seperti <code className="font-mono-code">tahlil</code>,{' '}
                      <code className="font-mono-code">bilal</code>, atau <code className="font-mono-code">qunut</code>.
                    </p>
                  </div>
                ) : (
                  filteredItems.map((item) => (
                    <ItemCard
                      key={item.id}
                      item={item}
                      isBookmarked={bookmarks.includes(item.id)}
                      onOpen={() => openItem(item.id)}
                    />
                  ))
                )}
              </section>
            ) : (
              /* 10 Bab Directory Grid */
              <section>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-bold tracking-tight">Daftar Bab (BAB-01 – BAB-10)</h2>
                  <span className="font-mono-code text-[11px]" style={{ color: 'var(--muted)' }}>
                    {ZANWIR_ITEMS.length} modul
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BAB_LIST.map((bab) => {
                    const babItems = ZANWIR_ITEMS.filter((it) => it.babCode === bab.code);
                    return (
                      <button
                        key={bab.code}
                        type="button"
                        onClick={() => {
                          if (babItems.length === 1) {
                            openItem(babItems[0].id);
                          } else {
                            setSelectedBab(bab.code);
                          }
                        }}
                        className="pressable rounded-3xl p-4 border text-left flex items-start gap-3.5"
                        style={{
                          background: 'var(--surface)',
                          borderColor: 'var(--border)',
                        }}
                      >
                        <div
                          className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border"
                          style={{
                            background: 'var(--accent-soft)',
                            borderColor: 'var(--accent-border)',
                            color: 'var(--accent)',
                          }}
                        >
                          <BabIcon name={bab.iconName} className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="font-mono-code text-[11px] font-semibold"
                              style={{ color: 'var(--gold)' }}
                            >
                              {bab.code}
                            </span>
                            <span
                              className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                              style={{ background: 'var(--surface-2)', color: 'var(--muted)' }}
                            >
                              {babItems.length} item
                            </span>
                          </div>
                          <h3 className="text-[15px] font-bold leading-snug mt-0.5 truncate">
                            {bab.title}
                          </h3>
                          <p className="text-xs leading-relaxed mt-0.5 line-clamp-2" style={{ color: 'var(--muted)' }}>
                            {bab.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}

        {tab === 'bookmark' && (
          <div className="space-y-4 animate-fade-up">
            <div>
              <h2 className="text-lg font-bold tracking-tight">Tersimpan</h2>
              <p className="text-xs" style={{ color: 'var(--muted)' }}>
                Akses 1-tap ke bacaan favorit di perangkat ini.
              </p>
            </div>
            {bookmarkedItems.length === 0 ? (
              <div
                className="rounded-3xl p-8 border text-center"
                style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <p className="text-sm font-semibold mb-1">Belum ada bookmark</p>
                <p className="text-xs" style={{ color: 'var(--muted)' }}>
                  Tekan ikon bookmark saat membaca agar mudah ditemukan kembali.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {bookmarkedItems.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    isBookmarked
                    onOpen={() => openItem(item.id)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'antrean' && (
          <PlaylistsView
            playlists={playlists}
            onCreate={(name, desc) => createPlaylist(name, desc)}
            onDelete={deletePlaylist}
            onMoveItem={movePlaylistItem}
            onRemoveItem={removePlaylistItem}
            onStartPlaylist={(pl) => {
              if (pl.itemIds.length > 0) {
                openItem(pl.itemIds[0], { name: pl.name, ids: pl.itemIds });
              }
            }}
            onPrintPlaylist={(pl) => {
              const items = pl.itemIds
                .map((id) => getItemById(id))
                .filter((i): i is ZanWirItem => Boolean(i));
              triggerPrint(pl.name, items);
            }}
          />
        )}

        <FooterWatermark />
      </main>

      {/* Bottom Glass Tab Bar (Mobile-First Thumb Navigation) */}
      <nav className="fixed bottom-0 left-0 right-0 z-20 px-4 pb-safe pointer-events-none">
        <div
          className="max-w-sm mx-auto glass-strong border rounded-3xl p-1.5 grid grid-cols-3 gap-1 pointer-events-auto"
          style={{ boxShadow: 'var(--shadow)' }}
        >
          {[
            { key: 'beranda' as const, label: 'Beranda', icon: BookOpen },
            { key: 'bookmark' as const, label: 'Simpan', icon: Bookmark, badge: bookmarks.length },
            { key: 'antrean' as const, label: 'Antrean', icon: ListMusic, badge: playlists.length },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className="pressable h-12 rounded-2xl flex flex-col items-center justify-center gap-0.5 relative"
                style={{
                  background: active ? 'var(--accent-soft)' : 'transparent',
                  color: active ? 'var(--accent)' : 'var(--muted)',
                }}
              >
                <div className="relative">
                  <Icon className="w-[18px] h-[18px]" />
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full text-[9px] font-bold flex items-center justify-center"
                      style={{
                        background: active ? 'var(--accent)' : 'var(--surface-2)',
                        color: active ? 'var(--accent-ink)' : 'var(--muted)',
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-semibold">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <SettingsSheet
        open={settingsOpen}
        settings={settings}
        canInstallPwa={Boolean(installPrompt)}
        onClose={() => setSettingsOpen(false)}
        onUpdate={updateSettings}
        onInstallPwa={() => void handleInstallPwa()}
      />

      {printPayload && <PrintDocument title={printPayload.title} items={printPayload.items} />}
    </div>
  );
}

interface ItemCardProps {
  item: ZanWirItem;
  isBookmarked: boolean;
  onOpen: () => void;
}

function ItemCard({ item, isBookmarked, onOpen }: ItemCardProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="pressable w-full rounded-3xl p-4 border text-left flex items-center justify-between gap-3"
      style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5 mb-1">
          <span
            className="font-mono-code text-[10px] font-semibold px-2 py-0.5 rounded-md border"
            style={{
              color: 'var(--accent)',
              background: 'var(--accent-soft)',
              borderColor: 'var(--accent-border)',
            }}
          >
            {item.babCode}
          </span>
          {item.verificationStatus === 'draft_needs_review' ? (
            <span
              className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border"
              style={{
                color: 'var(--warn)',
                background: 'var(--warn-soft)',
                borderColor: 'var(--warn-border)',
              }}
            >
              <AlertTriangle className="w-2.5 h-2.5" />
              Draft
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border"
              style={{
                color: 'var(--gold)',
                background: 'var(--gold-soft)',
                borderColor: 'var(--gold-border)',
              }}
            >
              <Check className="w-2.5 h-2.5" />
              Baku
            </span>
          )}
          {isBookmarked && <Bookmark className="w-3 h-3" style={{ color: 'var(--gold)' }} fill="currentColor" />}
        </div>
        <h3 className="text-[15px] font-bold leading-snug truncate">{item.titleId}</h3>
        <p className="text-xs mt-0.5 line-clamp-1" style={{ color: 'var(--muted)' }}>
          {item.summary}
        </p>
      </div>
      <ChevronRight className="w-5 h-5 shrink-0" style={{ color: 'var(--muted)' }} />
    </button>
  );
}

export default App;
