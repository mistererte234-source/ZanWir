import { Download, RotateCcw, X } from 'lucide-react';
import { DEFAULT_SETTINGS, type ReaderSettings, type ThemeMode } from '../types/content';

interface SettingsSheetProps {
  open: boolean;
  settings: ReaderSettings;
  canInstallPwa: boolean;
  onClose: () => void;
  onUpdate: (patch: Partial<ReaderSettings>) => void;
  onInstallPwa: () => void;
}

const THEMES: { key: ThemeMode; label: string; bg: string; dot: string; desc: string }[] = [
  { key: 'dark', label: 'ZanDev Dark', bg: '#0f1311', dot: '#34d399', desc: 'Redup / Masjid' },
  { key: 'sepia', label: 'Majelis Sepia', bg: '#f4ecd8', dot: '#9a7420', desc: 'Hangat / Kertas' },
  { key: 'light', label: 'Clean Light', bg: '#faf9f6', dot: '#1b4d3e', desc: 'Siang / Terang' },
];

export function SettingsSheet({
  open,
  settings,
  canInstallPwa,
  onClose,
  onUpdate,
  onInstallPwa,
}: SettingsSheetProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs no-print"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 border animate-sheet-up pb-safe max-h-[88vh] overflow-y-auto"
        style={{ background: 'var(--surface)', borderColor: 'var(--border-strong)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base font-bold">Tampilan & Reader</h3>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>
              Tersimpan otomatis di perangkat (offline)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="pressable w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: 'var(--surface-2)', color: 'var(--muted)' }}
            aria-label="Tutup pengaturan"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Theme Picker */}
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-wider mb-2.5" style={{ color: 'var(--muted)' }}>
            Tema Bacaan
          </p>
          <div className="grid grid-cols-3 gap-2">
            {THEMES.map((t) => {
              const active = settings.theme === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => onUpdate({ theme: t.key })}
                  className="pressable rounded-2xl p-3 border text-left"
                  style={{
                    background: 'var(--surface-2)',
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    boxShadow: active ? '0 0 0 1px var(--accent)' : 'none',
                  }}
                >
                  <div
                    className="w-full h-7 rounded-lg border mb-2 flex items-center justify-end pr-2"
                    style={{ background: t.bg, borderColor: 'rgba(128,128,128,0.22)' }}
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: t.dot }} />
                  </div>
                  <p className="text-xs font-semibold leading-tight">{t.label}</p>
                  <p className="text-[10px] mt-0.5" style={{ color: 'var(--muted)' }}>
                    {t.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Arabic Font Size Slider */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
              Ukuran Teks Arab
            </p>
            <span className="font-mono-code text-xs font-semibold" style={{ color: 'var(--accent)' }}>
              {settings.arabicSize}px
            </span>
          </div>
          <input
            type="range"
            min={22}
            max={44}
            step={1}
            value={settings.arabicSize}
            onChange={(e) => onUpdate({ arabicSize: Number(e.target.value) })}
            className="w-full accent-emerald-400"
          />
          <div
            className="mt-2 rounded-2xl p-3 border"
            style={{ background: 'var(--bg)', borderColor: 'var(--border)' }}
          >
            <p
              className="font-arabic leading-[1.9]"
              style={{ fontSize: `${settings.arabicSize}px`, color: 'var(--text)' }}
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
          </div>
        </div>

        {/* Script Layer Toggles */}
        <div className="space-y-2 mb-5">
          <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--muted)' }}>
            Lapisan Teks
          </p>
          {[
            { key: 'showArabic' as const, label: 'Teks Arab (RTL)' },
            { key: 'showLatin' as const, label: 'Transliterasi Latin / Panduan' },
            { key: 'showTranslation' as const, label: 'Terjemahan / Catatan' },
          ].map((row) => {
            const on = settings[row.key];
            return (
              <button
                key={row.key}
                type="button"
                onClick={() => onUpdate({ [row.key]: !on })}
                className="pressable w-full rounded-2xl px-4 py-3 border flex items-center justify-between"
                style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}
              >
                <span className="text-sm font-medium">{row.label}</span>
                <span
                  className="w-11 h-6 rounded-full p-0.5 transition-colors flex items-center"
                  style={{
                    background: on ? 'var(--accent)' : 'var(--border-strong)',
                    justifyContent: on ? 'flex-end' : 'flex-start',
                  }}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow" />
                </span>
              </button>
            );
          })}
        </div>

        {/* PWA Install & Reset */}
        <div className="flex flex-col gap-2">
          {canInstallPwa && (
            <button
              type="button"
              onClick={onInstallPwa}
              className="pressable w-full h-11 rounded-2xl font-semibold text-sm inline-flex items-center justify-center gap-2"
              style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              <Download className="w-4 h-4" />
              Install ZanWir ke Layar Utama
            </button>
          )}
          <button
            type="button"
            onClick={() => onUpdate(DEFAULT_SETTINGS)}
            className="pressable w-full h-10 rounded-2xl text-xs font-semibold border inline-flex items-center justify-center gap-1.5"
            style={{
              background: 'transparent',
              borderColor: 'var(--border)',
              color: 'var(--muted)',
            }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Preferensi Default
          </button>
        </div>
      </div>
    </div>
  );
}
