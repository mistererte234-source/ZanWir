import type { ZanWirItem } from '../types/content';

interface PrintDocumentProps {
  title: string;
  items: ZanWirItem[];
}

export function PrintDocument({ title, items }: PrintDocumentProps) {
  if (items.length === 0) return null;

  return (
    <div className="print-only">
      <div style={{ borderBottom: '2px solid #0f5132', paddingBottom: '10px', marginBottom: '14px' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#0f5132', fontWeight: 700 }}>
          ZanWir — Buku Saku A5 (ZanDev Edition)
        </div>
        <h1 style={{ fontSize: '19px', margin: '4px 0 2px', color: '#0b1912' }}>{title}</h1>
        <p style={{ fontSize: '11px', color: '#4b5563', margin: 0 }}>
          Dicetak dari zanwir.zandev.id · Total {items.length} bacaan
        </p>
      </div>

      {items.map((item, idx) => (
        <div key={item.id} style={{ marginBottom: '18px' }}>
          <div style={{ marginBottom: '8px' }}>
            <span style={{ fontSize: '10px', fontWeight: 700, color: '#0f5132', fontFamily: 'monospace' }}>
              {items.length > 1 ? `${idx + 1}. ` : ''}
              {item.babCode} · {item.babTitle}
            </span>
            <h2 style={{ fontSize: '15px', margin: '2px 0', color: '#111815' }}>{item.titleId}</h2>
            {item.verificationStatus === 'draft_needs_review' && (
              <p style={{ fontSize: '10px', color: '#92400e', margin: '2px 0 0' }}>
                [draft_needs_review] {item.sourceNote}
              </p>
            )}
          </div>

          {item.sections.map((section, sIdx) => (
            <div key={`${item.id}-${sIdx}`} className="print-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <strong style={{ fontSize: '12px', color: '#111815' }}>
                  {section.variantKey ? `[${section.variantKey.toUpperCase()}] ` : ''}
                  {section.order}. {section.label}
                </strong>
                {section.repeat && (
                  <span style={{ fontSize: '11px', fontFamily: 'monospace', color: '#0f5132', fontWeight: 700 }}>
                    {section.repeat}
                  </span>
                )}
              </div>

              {section.arabic && (
                <p className="font-arabic" style={{ fontSize: '21px', margin: '8px 0' }}>
                  {section.arabic}
                </p>
              )}

              {section.latin && (
                <p style={{ fontSize: '11.5px', lineHeight: 1.55, margin: '4px 0', color: '#0f5132', whiteSpace: 'pre-line' }}>
                  {section.latin}
                </p>
              )}

              {section.translation && (
                <p style={{ fontSize: '11px', lineHeight: 1.5, margin: '4px 0 0', color: '#374151' }}>
                  {section.translation}
                </p>
              )}
            </div>
          ))}
        </div>
      ))}

      <div style={{ marginTop: '14px', paddingTop: '8px', borderTop: '1px solid #d1d5db', textAlign: 'center', fontSize: '10px', color: '#4b5563' }}>
        ZanWir · Crafted by{' '}
        <a href="https://zandev.id" style={{ color: '#0f5132', fontWeight: 600 }}>
          ZanDev (https://zandev.id)
        </a>
      </div>
    </div>
  );
}
