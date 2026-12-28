export function FooterWatermark() {
  return (
    <footer className="mt-10 mb-4 px-4 text-center">
      <div
        className="inline-flex flex-col items-center gap-1 rounded-2xl px-4 py-2.5 border"
        style={{
          borderColor: 'var(--border)',
          background: 'var(--surface)',
        }}
      >
        <p className="text-[11px] tracking-wide" style={{ color: 'var(--muted)' }}>
          ZanWir · Offline-First Majelis Edition
        </p>
        <a
          href="https://zandev.id"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold transition-opacity hover:opacity-85"
          style={{ color: 'var(--accent)' }}
        >
          <span>Crafted by</span>
          <span
            className="font-mono-code tracking-tight px-1.5 py-0.5 rounded-md border"
            style={{
              borderColor: 'var(--gold-border)',
              background: 'var(--gold-soft)',
              color: 'var(--gold)',
            }}
          >
            ZanDev
          </span>
        </a>
      </div>
    </footer>
  );
}
