// Inline SVGs from the original markup (also in public/icons/inline).

export function Spark({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 30 30" className={className}>
      <path fill="currentColor" d="M15 0l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" />
    </svg>
  );
}

export function StrikeLine() {
  return (
    <svg preserveAspectRatio="none" viewBox="0 0 100 20" className="tb_strike-line">
      <path strokeLinecap="round" strokeWidth="9" stroke="#ff6b57" fill="none" d="M2 12C20 4 40 18 58 9S88 6 98 10" />
    </svg>
  );
}

export function RiderBody() {
  return (
    <svg viewBox="0 0 130 90" className="tb_rider-body">
      <g strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" stroke="#14120f">
        <path fill="#d4f25a" d="M28 66h40l16-18h18l2 22H86L72 56H40z" />
        <path fill="none" d="M98 46l-8-14h10" />
        <path fill="#101827" d="M54 50c-2-16 4-26 16-28l10 4-6 18z" />
        <path fill="#ff6b57" d="M64 16a12 12 0 1 0 24 0 12 12 0 1 0-24 0z" />
        <path fill="none" d="M70 18h14" />
        <path fill="none" d="M72 30l18 12" />
      </g>
    </svg>
  );
}

export function Wheel({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className}>
      <path strokeWidth="4" stroke="#14120f" fill="#141418" d="M3 20a17 17 0 1 0 34 0 17 17 0 1 0-34 0z" />
      <path strokeWidth="2" stroke="#f5f0e6" d="M20 5v30M5 20h30" />
    </svg>
  );
}

export function StickerIcon() {
  return (
    <svg viewBox="0 0 32 32" className="tb_sticker-icon">
      <path
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeWidth="2.2"
        stroke="#1b1915"
        fill="none"
        d="M11 18V8a2 2 0 0 1 4 0v8M15 15V6a2 2 0 0 1 4 0v10M19 15V8a2 2 0 0 1 4 0v11c0 6-4 10-9 10-4 0-6-2-8-6l-3-5a2 2 0 0 1 3.4-2L11 20M6 7.5c-1.2 1-1.8 2.4-1.8 4M8.5 4.2c-1.6.6-2.8 1.7-3.4 3.2"
      />
    </svg>
  );
}
