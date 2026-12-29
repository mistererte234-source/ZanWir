import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  ListPlus,
  Minus,
  Pause,
  Play,
  Plus,
  Printer,
  RotateCcw,
  ShieldAlert,
  SlidersHorizontal,
  Sun,
  X,
} from 'lucide-react';
import type { EventPlaylist, ReaderSettings, ZanWirItem } from '../types/content';
import { useWakeLock } from '../lib/useWakeLock';

interface ReaderViewProps {
  item: ZanWirItem;
  settings: ReaderSettings;
  isBookmarked: boolean;
  playlists: EventPlaylist[];
  sequenceLabel?: string;
  onBack: () => void;
  onGoHome: () => void;
  onToggleBookmark: (id: string) => void;
  onUpdateSettings: (patch: Partial<ReaderSettings>) => void;
  onOpenSettings: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onToggleItemInPlaylist: (playlistId: string, itemId: string) => void;
  onCreatePlaylistWithItem: (name: string, itemId: string) => void;
  onPrintSingle: (item: ZanWirItem) => void;
}

export function ReaderView({
  item,
  settings,
  isBookmarked,
  playlists,
  sequenceLabel,
  onBack,
  onGoHome,
  onToggleBookmark,
  onUpdateSettings,
  onOpenSettings,
  onPrev,
  onNext,
  onToggleItemInPlaylist,
  onCreatePlaylistWithItem,
  onPrintSingle,
}: ReaderViewProps) {
  const [activeVariant, setActiveVariant] = useState<string>(item.variants?.[0]?.key ?? '');
  const [barsVisible, setBarsVisible] = useState(true);
  const [autoScroll, setAutoScroll] = useState(false);
  const [playlistModalOpen, setPlaylistModalOpen] = useState(false);
  const [showSourceInfo, setShowSourceInfo] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [counts, setCounts] = useState<Record<number, number>>({});
  const lastScrollY = useRef(0);
  const wakeLock = useWakeLock();

  // Reset variant & scroll top when item changes
  useEffect(() => {
    setActiveVariant(item.variants?.[0]?.key ?? '');
    setAutoScroll(false);
    setShowSourceInfo(false);
    setCounts({});
    setBarsVisible(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [item.id, item.variants]);

  // Auto-hide bars on scroll down (classic iOS reading UX)
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (autoScroll) return;
      if (y < 60) {
        setBarsVisible(true);
      } else if (y > lastScrollY.current + 14) {
        setBarsVisible(false);
      } else if (y < lastScrollY.current - 14) {
        setBarsVisible(true);
      }
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [autoScroll]);

  // Smooth Auto-Scroll loop
  useEffect(() => {
    if (!autoScroll) return;
    let rafId = 0;
    let lastTime = performance.now();
    const pxPerSecond = 18 + settings.scrollSpeed * 14;

    const step = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      window.scrollBy(0, pxPerSecond * dt);

      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setAutoScroll(false);
        setBarsVisible(true);
        return;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [autoScroll, settings.scrollSpeed]);

  const visibleSections = useMemo(() => {
    if (!item.variants?.length) return item.sections;
    return item.sections.filter((s) => !s.variantKey || s.variantKey === activeVariant);
  }, [item, activeVariant]);

  const activeVariantMeta = item.variants?.find((v) => v.key === activeVariant);

  const handleRepeatTap = (order: number, repeatStr?: string) => {
    const target = parseInt((repeatStr ?? '').replace(/\D/g, ''), 10) || 33;
    setCounts((prev) => {
      const next = (prev[order] ?? 0) + 1;
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        try {
          navigator.vibrate(next === target ? [18, 40, 18] : 8);
        } catch {
          // ignore
        }
      }
      return { ...prev, [order]: next > target ? 1 : next };
    });
  };

  const cycleScrollSpeed = () => {
    const nextSpeed = settings.scrollSpeed >= 5 ? 1 : settings.scrollSpeed + 1;
    onUpdateSettings({ scrollSpeed: nextSpeed });
  };

  const handleCreatePlaylist = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newPlaylistName.trim();
    if (!name) return;
    onCreatePlaylistWithItem(name, item.id);
    setNewPlaylistName('');
  };

  return (
    <div className="min-h-screen pb-36 no-print">
      {/* Top Translucent Glass Toolbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-30 glass border-b pt-safe transition-transform duration-300 ${
          barsVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-2xl mx-auto px-3 h-14 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="pressable inline-flex items-center gap-1 h-10 px-2.5 rounded-xl text-sm font-medium shrink-0"
            style={{ color: 'var(--text)' }}
            aria-label="Kembali"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Kembali</span>
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onGoHome}
              className="pressable inline-flex items-center gap-1.5 h-9 px-2 rounded-xl shrink-0"
              title="Kembali ke Beranda ZanWir"
              aria-label="Kembali ke Beranda ZanWir"
            >
              <img src="/logo-mark.webp" alt="ZanWir" className="w-6 h-6 object-contain" />
              <span
                className="font-mono-code text-[11px] font-medium px-1.5 py-0.5 rounded-md border"
                style={{
                  color: 'var(--accent)',
                  background: 'var(--accent-soft)',
                  borderColor: 'var(--accent-border)',
                }}
              >
                {item.babCode}
              </span>
            </button>
            {sequenceLabel && (
              <span className="text-[11px] truncate hidden sm:inline" style={{ color: 'var(--muted)' }}>
                {sequenceLabel}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onToggleBookmark(item.id)}
              className="pressable w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                color: isBookmarked ? 'var(--gold)' : 'var(--text-soft)',
                background: isBookmarked ? 'var(--gold-soft)' : 'transparent',
              }}
              aria-label={isBookmarked ? 'Hapus bookmark' : 'Simpan bookmark'}
            >
              <Bookmark className="w-[18px] h-[18px]" fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={() => setPlaylistModalOpen(true)}
              className="pressable w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ color: 'var(--text-soft)' }}
              aria-label="Tambahkan ke Antrean Acara"
            >
              <ListPlus className="w-[19px] h-[19px]" />
            </button>
            <button
              type="button"
              onClick={() => onPrintSingle(item)}
              className="pressable w-10 h-10 rounded-xl flex items-center justify-center hidden sm:flex"
              style={{ color: 'var(--text-soft)' }}
              aria-label="Cetak A5"
            >
              <Printer className="w-[18px] h-[18px]" />
            </button>
            <button
              type="button"
              onClick={onOpenSettings}
              className="pressable w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ color: 'var(--text-soft)' }}
              aria-label="Pengaturan Reader"
            >
              <SlidersHorizontal className="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Reading Column (tap body gently to show/hide bars) */}
      <main
        className="max-w-2xl mx-auto px-4 pt-20 animate-fade-up"
        onClick={(e) => {
          const target = e.target as HTMLElement;
          if (target.closest('button, a, input')) return;
          setBarsVisible((v) => !v);
        }}
      >
        {/* Compact Buku Saku Title Header (no noisy meta clutter) */}
        <div className="mb-5 pt-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span
                  className="font-mono-code text-[11px] font-semibold"
                  style={{ color: 'var(--accent)' }}
                >
                  {item.babCode} · {item.babTitle}
                </span>
                {item.verificationStatus === 'draft_needs_review' && (
                  <span
                    className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border"
                    style={{
                      color: 'var(--warn)',
                      background: 'var(--warn-soft)',
                      borderColor: 'var(--warn-border)',
                    }}
                  >
                    <AlertTriangle className="w-2.5 h-2.5" />
                    Perlu Cek
                  </span>
                )}
              </div>
              <h1 className="text-[22px] sm:text-[26px] font-bold leading-snug tracking-tight">
                {item.titleId}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => setShowSourceInfo((v) => !v)}
              className="pressable shrink-0 h-8 px-2.5 rounded-full text-[11px] font-semibold border mt-1"
              style={{
                color: showSourceInfo ? 'var(--accent)' : 'var(--muted)',
                background: showSourceInfo ? 'var(--accent-soft)' : 'var(--surface)',
                borderColor: showSourceInfo ? 'var(--accent-border)' : 'var(--border)',
              }}
            >
              {showSourceInfo ? 'Tutup Info' : 'Info'}
            </button>
          </div>

          {item.titleAr && (
            <p
              className="font-arabic text-[24px] sm:text-[28px] leading-[1.9] mt-1"
              style={{ color: 'var(--gold)' }}
            >
              {item.titleAr}
            </p>
          )}

          {showSourceInfo && (
            <div
              className="mt-3 rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed border space-y-2 animate-fade-up"
              style={{
                borderColor: 'var(--border)',
                background: 'var(--surface)',
                color: 'var(--text-soft)',
              }}
            >
              <p>{item.summary}</p>
              <p style={{ color: 'var(--muted)' }}>
                <strong style={{ color: 'var(--text-soft)' }}>Sumber: </strong>
                {item.sourceNote}
                {item.sourceRef ? ` (${item.sourceRef})` : ''}
              </p>
              {item.ijazahNote && (
                <p className="flex items-start gap-2 pt-1" style={{ color: 'var(--gold)' }}>
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{item.ijazahNote}</span>
                </p>
              )}
            </div>
          )}
        </div>

        {/* Variant Switcher (iOS Segmented Control) */}
        {item.variants && item.variants.length > 0 && (
          <div className="mb-4">
            <div
              className="p-1 rounded-2xl border grid gap-1"
              style={{
                background: 'var(--surface-2)',
                borderColor: 'var(--border)',
                gridTemplateColumns: `repeat(${item.variants.length}, minmax(0, 1fr))`,
              }}
            >
              {item.variants.map((v) => {
                const isActive = v.key === activeVariant;
                return (
                  <button
                    key={v.key}
                    type="button"
                    onClick={() => setActiveVariant(v.key)}
                    className="pressable py-2.5 px-3 rounded-xl text-[13px] font-semibold transition-all"
                    style={{
                      background: isActive ? 'var(--surface)' : 'transparent',
                      color: isActive ? 'var(--accent)' : 'var(--muted)',
                      boxShadow: isActive ? '0 2px 10px rgba(0,0,0,0.16)' : 'none',
                    }}
                  >
                    {v.label}
                  </button>
                );
              })}
            </div>
            {activeVariantMeta?.description && (
              <p className="text-xs mt-2 px-1" style={{ color: 'var(--muted)' }}>
                {activeVariantMeta.description}
              </p>
            )}
          </div>
        )}

        {/* Section Reading Cards */}
        <div className="space-y-4">
          {visibleSections.map((section, idx) => {
            const countVal = counts[idx] ?? 0;
            const targetCount = parseInt((section.repeat ?? '').replace(/\D/g, ''), 10) || 0;
            const isComplete = targetCount > 0 && countVal >= targetCount;
            const isPlaceholder = !section.arabic && section.latin.startsWith('[');

            return (
              <article
                key={`${activeVariant}-${section.order}-${idx}`}
                className="rounded-3xl p-5 border transition-colors"
                style={{
                  background: 'var(--surface)',
                  borderColor: isComplete ? 'var(--accent-border)' : 'var(--border)',
                }}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span
                      className="font-mono-code text-[11px] font-semibold w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        background: 'var(--surface-2)',
                        color: 'var(--muted)',
                      }}
                    >
                      {section.order}
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-[15px] font-semibold leading-snug" style={{ color: 'var(--text)' }}>
                        {section.label}
                      </h2>
                      {section.note && (
                        <p className="text-xs mt-0.5 leading-relaxed" style={{ color: 'var(--muted)' }}>
                          {section.note}
                        </p>
                      )}
                    </div>
                  </div>

                  {section.repeat && (
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleRepeatTap(idx, section.repeat)}
                        className="pressable inline-flex items-center gap-1.5 h-8 px-2.5 rounded-full text-xs font-mono-code font-semibold border"
                        style={{
                          background: isComplete ? 'var(--accent)' : 'var(--accent-soft)',
                          color: isComplete ? 'var(--accent-ink)' : 'var(--accent)',
                          borderColor: 'var(--accent-border)',
                        }}
                        title="Ketuk untuk menghitung dzikir"
                      >
                        <span>{section.repeat}</span>
                        {countVal > 0 && (
                          <span className="opacity-90">
                            · {countVal}
                          </span>
                        )}
                      </button>
                      {countVal > 0 && (
                        <button
                          type="button"
                          onClick={() => setCounts((prev) => ({ ...prev, [idx]: 0 }))}
                          className="pressable w-7 h-7 rounded-full flex items-center justify-center"
                          style={{ color: 'var(--muted)', background: 'var(--surface-2)' }}
                          aria-label="Reset hitungan"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Arabic RTL Text */}
                {settings.showArabic && section.arabic && (
                  <p
                    className="font-arabic my-4 select-text"
                    style={{
                      fontSize: `${settings.arabicSize}px`,
                      lineHeight: 2.15,
                      color: 'var(--text)',
                    }}
                  >
                    {section.arabic}
                  </p>
                )}

                {/* Placeholder cue when Arabic text is awaiting verification */}
                {settings.showArabic && !section.arabic && isPlaceholder && (
                  <div
                    className="my-3 rounded-2xl px-3.5 py-2.5 border border-dashed text-xs"
                    style={{
                      borderColor: 'var(--warn-border)',
                      background: 'var(--warn-soft)',
                      color: 'var(--warn)',
                    }}
                  >
                    Slot teks Arab sengaja dikosongkan sampai naskah fisik/terverifikasi ditempel.
                  </div>
                )}

                {/* Latin Transliteration / Guide */}
                {settings.showLatin && section.latin && (
                  <p
                    className="text-[14.5px] leading-[1.75] whitespace-pre-line mt-2"
                    style={{
                      color: isPlaceholder ? 'var(--muted)' : 'var(--accent)',
                      fontStyle: section.arabic ? 'italic' : 'normal',
                    }}
                  >
                    {section.latin}
                  </p>
                )}

                {/* Translation */}
                {settings.showTranslation && section.translation && (
                  <p
                    className="text-[14px] leading-[1.7] mt-2.5 pt-2.5 border-t"
                    style={{
                      borderColor: 'var(--border)',
                      color: 'var(--text-soft)',
                    }}
                  >
                    {section.translation}
                  </p>
                )}
              </article>
            );
          })}
        </div>

        {/* Prev / Next Navigation Cards */}
        {(onPrev || onNext) && (
          <div className="grid grid-cols-2 gap-3 mt-6">
            <button
              type="button"
              disabled={!onPrev}
              onClick={onPrev}
              className="pressable rounded-2xl p-3.5 border flex items-center gap-2 text-left disabled:opacity-35"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <ChevronLeft className="w-5 h-5 shrink-0" style={{ color: 'var(--accent)' }} />
              <div className="min-w-0">
                <span className="block text-[11px]" style={{ color: 'var(--muted)' }}>
                  Sebelumnya
                </span>
                <span className="block text-xs font-semibold truncate">Bacaan Prev</span>
              </div>
            </button>
            <button
              type="button"
              disabled={!onNext}
              onClick={onNext}
              className="pressable rounded-2xl p-3.5 border flex items-center justify-end gap-2 text-right disabled:opacity-35"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className="min-w-0">
                <span className="block text-[11px]" style={{ color: 'var(--muted)' }}>
                  Selanjutnya
                </span>
                <span className="block text-xs font-semibold truncate">Bacaan Next</span>
              </div>
              <ChevronRight className="w-5 h-5 shrink-0" style={{ color: 'var(--accent)' }} />
            </button>
          </div>
        )}
      </main>

      {/* Floating Bottom Glass Reader Dock */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-30 px-3 pb-safe transition-transform duration-300 ${
          barsVisible || autoScroll ? 'translate-y-0' : 'translate-y-[120%]'
        }`}
      >
        <div
          className="max-w-lg mx-auto glass-strong border rounded-3xl p-2 flex items-center justify-between gap-1.5"
          style={{ boxShadow: 'var(--shadow)' }}
        >
          {/* Auto-Scroll Play/Pause */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setAutoScroll((s) => !s)}
              className="pressable h-10 px-3.5 rounded-2xl inline-flex items-center gap-1.5 text-xs font-semibold"
              style={{
                background: autoScroll ? 'var(--accent)' : 'var(--accent-soft)',
                color: autoScroll ? 'var(--accent-ink)' : 'var(--accent)',
              }}
              aria-label={autoScroll ? 'Jeda auto-scroll' : 'Mulai auto-scroll'}
            >
              {autoScroll ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span className="hidden xs:inline">{autoScroll ? 'Jalan' : 'Scroll'}</span>
            </button>
            <button
              type="button"
              onClick={cycleScrollSpeed}
              className="pressable h-10 px-2.5 rounded-2xl font-mono-code text-[11px] font-semibold"
              style={{ background: 'var(--surface-2)', color: 'var(--text-soft)' }}
              title="Ubah kecepatan auto-scroll"
            >
              {settings.scrollSpeed}x
            </button>
          </div>

          {/* Font Size Quick Controls */}
          <div className="flex items-center gap-1 rounded-2xl p-0.5" style={{ background: 'var(--surface-2)' }}>
            <button
              type="button"
              onClick={() => onUpdateSettings({ arabicSize: Math.max(22, settings.arabicSize - 2) })}
              className="pressable w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ color: 'var(--text-soft)' }}
              aria-label="Perkecil teks Arab"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-mono-code text-[11px] w-7 text-center" style={{ color: 'var(--muted)' }}>
              {settings.arabicSize}
            </span>
            <button
              type="button"
              onClick={() => onUpdateSettings({ arabicSize: Math.min(44, settings.arabicSize + 2) })}
              className="pressable w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ color: 'var(--text-soft)' }}
              aria-label="Perbesar teks Arab"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Script Toggles + Wake Lock */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onUpdateSettings({ showLatin: !settings.showLatin })}
              className="pressable h-10 px-2.5 rounded-2xl text-[11px] font-bold"
              style={{
                background: settings.showLatin ? 'var(--accent-soft)' : 'transparent',
                color: settings.showLatin ? 'var(--accent)' : 'var(--muted)',
              }}
              title="Tampilkan/sembunyikan Latin"
            >
              LT
            </button>
            <button
              type="button"
              onClick={() => onUpdateSettings({ showTranslation: !settings.showTranslation })}
              className="pressable h-10 px-2.5 rounded-2xl text-[11px] font-bold"
              style={{
                background: settings.showTranslation ? 'var(--accent-soft)' : 'transparent',
                color: settings.showTranslation ? 'var(--accent)' : 'var(--muted)',
              }}
              title="Tampilkan/sembunyikan Terjemahan"
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => void wakeLock.toggle()}
              disabled={!wakeLock.supported}
              className="pressable w-10 h-10 rounded-2xl flex items-center justify-center disabled:opacity-35"
              style={{
                background: wakeLock.active ? 'var(--gold-soft)' : 'transparent',
                color: wakeLock.active ? 'var(--gold)' : 'var(--muted)',
              }}
              title={
                wakeLock.supported
                  ? wakeLock.active
                    ? 'Wake Lock aktif — layar tetap menyala'
                    : 'Aktifkan Wake Lock'
                  : 'Wake Lock tidak didukung browser ini'
              }
              aria-label="Toggle Wake Lock"
            >
              <Sun className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Add-to-Playlist Bottom Sheet */}
      {playlistModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs"
          onClick={() => setPlaylistModalOpen(false)}
        >
          <div
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 border animate-sheet-up pb-safe"
            style={{ background: 'var(--surface)', borderColor: 'var(--border-strong)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold">Simpan ke Antrean Acara</h3>
              <button
                type="button"
                onClick={() => setPlaylistModalOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: 'var(--surface-2)', color: 'var(--muted)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 max-h-56 overflow-y-auto mb-4">
              {playlists.map((pl) => {
                const inside = pl.itemIds.includes(item.id);
                return (
                  <button
                    key={pl.id}
                    type="button"
                    onClick={() => onToggleItemInPlaylist(pl.id, item.id)}
                    className="pressable w-full rounded-2xl px-3.5 py-3 border flex items-center justify-between text-left"
                    style={{
                      background: inside ? 'var(--accent-soft)' : 'var(--surface-2)',
                      borderColor: inside ? 'var(--accent-border)' : 'var(--border)',
                    }}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">{pl.name}</p>
                      <p className="text-[11px]" style={{ color: 'var(--muted)' }}>
                        {pl.itemIds.length} bacaan
                      </p>
                    </div>
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: inside ? 'var(--accent)' : 'var(--surface)',
                        color: inside ? 'var(--accent-ink)' : 'var(--muted)',
                      }}
                    >
                      {inside ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleCreatePlaylist} className="flex gap-2">
              <input
                type="text"
                value={newPlaylistName}
                onChange={(e) => setNewPlaylistName(e.target.value)}
                placeholder="Buat antrean baru (mis: Haul 100 Hari)"
                className="flex-1 h-11 px-3.5 rounded-2xl text-sm border outline-none"
                style={{
                  background: 'var(--bg)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text)',
                }}
              />
              <button
                type="submit"
                className="pressable h-11 px-4 rounded-2xl text-sm font-semibold"
                style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                Buat
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
