import { useEffect, useState } from 'react';

interface SplashScreenProps {
  onDone: () => void;
}

export function SplashScreen({ onDone }: SplashScreenProps) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), 1050);
    const t2 = setTimeout(() => onDone(), 1450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);

  const handleSkip = () => {
    setLeaving(true);
    setTimeout(() => onDone(), 250);
  };

  return (
    <div
      onClick={handleSkip}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between px-6 py-12 cursor-pointer transition-opacity duration-400 no-print ${
        leaving ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background: 'radial-gradient(circle at 50% 42%, #182720 0%, #0f1311 62%, #090c0a 100%)',
      }}
      aria-label="Memuat ZanWir"
    >
      <div />

      {/* Center Emblem & Title */}
      <div className="flex flex-col items-center text-center animate-splash-pop">
        <div
          className="relative w-28 h-28 rounded-[32px] p-3 flex items-center justify-center mb-5 border"
          style={{
            background: 'rgba(22, 28, 25, 0.72)',
            borderColor: 'rgba(214, 178, 94, 0.34)',
            boxShadow: '0 0 48px rgba(52, 211, 153, 0.16), 0 0 90px rgba(214, 178, 94, 0.12)',
          }}
        >
          <img
            src="/logo-mark.webp"
            alt="ZanWir Logo"
            className="w-full h-full object-contain"
          />
        </div>

        <h1 className="text-[30px] font-bold tracking-tight leading-none" style={{ color: '#eef2ef' }}>
          ZanWir
        </h1>
        <p className="text-xs tracking-[0.14em] uppercase mt-2 font-medium" style={{ color: '#9aa7a0' }}>
          Buku Saku Majelis &amp; Wirid
        </p>

        {/* Minimal loading shimmer bar */}
        <div
          className="w-28 h-[3px] rounded-full overflow-hidden mt-6"
          style={{ background: 'rgba(255,255,255,0.08)' }}
        >
          <div
            className="h-full rounded-full animate-splash-bar"
            style={{
              background: 'linear-gradient(90deg, #34d399, #d6b25e)',
            }}
          />
        </div>
      </div>

      {/* ZanDev Signature */}
      <div className="flex flex-col items-center gap-1">
        <span className="text-[10px] tracking-[0.18em] uppercase" style={{ color: 'rgba(238,242,239,0.45)' }}>
          Crafted by
        </span>
        <a
          href="https://zandev.id"
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="font-mono-code text-xs font-semibold px-3 py-1 rounded-full border tracking-wide"
          style={{
            color: '#d6b25e',
            borderColor: 'rgba(214, 178, 94, 0.35)',
            background: 'rgba(214, 178, 94, 0.1)',
          }}
        >
          ZanDev.id
        </a>
      </div>
    </div>
  );
}
