import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Play,
  Plus,
  Printer,
  Trash2,
  X,
} from 'lucide-react';
import { getItemById } from '../data';
import type { EventPlaylist } from '../types/content';

interface PlaylistsViewProps {
  playlists: EventPlaylist[];
  onCreate: (name: string, description: string) => void;
  onDelete: (id: string) => void;
  onMoveItem: (playlistId: string, index: number, direction: -1 | 1) => void;
  onRemoveItem: (playlistId: string, itemId: string) => void;
  onStartPlaylist: (playlist: EventPlaylist) => void;
  onPrintPlaylist: (playlist: EventPlaylist) => void;
}

export function PlaylistsView({
  playlists,
  onCreate,
  onDelete,
  onMoveItem,
  onRemoveItem,
  onStartPlaylist,
  onPrintPlaylist,
}: PlaylistsViewProps) {
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate(name.trim(), desc.trim());
    setName('');
    setDesc('');
    setCreating(false);
  };

  return (
    <div className="space-y-4 animate-fade-up">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight">Antrean Acara</h2>
          <p className="text-xs" style={{ color: 'var(--muted)' }}>
            Susun urutan bacaan untuk satu hajatan — tersimpan offline.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreating((c) => !c)}
          className="pressable h-10 px-3.5 rounded-2xl text-xs font-semibold inline-flex items-center gap-1.5 shrink-0"
          style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
        >
          {creating ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          <span>{creating ? 'Batal' : 'Baru'}</span>
        </button>
      </div>

      {creating && (
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl p-4 border space-y-3"
          style={{ background: 'var(--surface)', borderColor: 'var(--accent-border)' }}
        >
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama acara (mis: Walimatus Safar Pak RT)"
            className="w-full h-11 px-3.5 rounded-2xl text-sm border outline-none"
            style={{ background: 'var(--bg)', borderColor: 'var(--border-strong)', color: 'var(--text)' }}
          />
          <input
            type="text"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Catatan singkat (opsional)"
            className="w-full h-11 px-3.5 rounded-2xl text-sm border outline-none"
            style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
          />
          <button
            type="submit"
            className="pressable w-full h-11 rounded-2xl text-sm font-semibold"
            style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            Simpan Antrean Acara
          </button>
        </form>
      )}

      {playlists.length === 0 ? (
        <div
          className="rounded-3xl p-8 border text-center"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <p className="text-sm font-medium mb-1">Belum ada antrean acara</p>
          <p className="text-xs" style={{ color: 'var(--muted)' }}>
            Buat antrean baru atau tambahkan langsung dari halaman bacaan.
          </p>
        </div>
      ) : (
        playlists.map((pl) => (
          <div
            key={pl.id}
            className="rounded-3xl p-4 border"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="min-w-0">
                <h3 className="text-[15px] font-bold truncate">{pl.name}</h3>
                {pl.description && (
                  <p className="text-xs mt-0.5 leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {pl.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => onDelete(pl.id)}
                className="pressable w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{ color: 'var(--muted)', background: 'var(--surface-2)' }}
                aria-label="Hapus antrean"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {pl.itemIds.length === 0 ? (
              <p className="text-xs py-3 text-center rounded-2xl border border-dashed" style={{ color: 'var(--muted)', borderColor: 'var(--border)' }}>
                Kosong — buka bacaan lalu tekan ikon + Antrean.
              </p>
            ) : (
              <div className="space-y-2 mb-3">
                {pl.itemIds.map((id, idx) => {
                  const item = getItemById(id);
                  if (!item) return null;
                  return (
                    <div
                      key={`${pl.id}-${id}-${idx}`}
                      className="rounded-2xl px-3 py-2.5 border flex items-center justify-between gap-2"
                      style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="font-mono-code text-[11px] w-6 h-6 rounded-lg flex items-center justify-center shrink-0 font-semibold"
                          style={{ background: 'var(--surface)', color: 'var(--accent)' }}
                        >
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate">{item.titleId}</p>
                          <p className="text-[10px] font-mono-code" style={{ color: 'var(--muted)' }}>
                            {item.babCode}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => onMoveItem(pl.id, idx, -1)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center disabled:opacity-30"
                          style={{ background: 'var(--surface)', color: 'var(--text-soft)' }}
                          aria-label="Naikkan urutan"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === pl.itemIds.length - 1}
                          onClick={() => onMoveItem(pl.id, idx, 1)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center disabled:opacity-30"
                          style={{ background: 'var(--surface)', color: 'var(--text-soft)' }}
                          aria-label="Turunkan urutan"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(pl.id, id)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center"
                          style={{ background: 'var(--surface)', color: 'var(--muted)' }}
                          aria-label="Hapus dari antrean"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={pl.itemIds.length === 0}
                onClick={() => onStartPlaylist(pl)}
                className="pressable h-10 rounded-2xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 disabled:opacity-35"
                style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                <Play className="w-3.5 h-3.5" />
                Baca Berurutan
              </button>
              <button
                type="button"
                disabled={pl.itemIds.length === 0}
                onClick={() => onPrintPlaylist(pl)}
                className="pressable h-10 rounded-2xl text-xs font-semibold border inline-flex items-center justify-center gap-1.5 disabled:opacity-35"
                style={{
                  background: 'transparent',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-soft)',
                }}
              >
                <Printer className="w-3.5 h-3.5" />
                Cetak Saku A5
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
