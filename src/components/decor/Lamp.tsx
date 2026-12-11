/** A small clay oil lamp with a softly flickering flame. */
export function Lamp({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <defs>
        <radialGradient id="lamp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffcf70" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ff9f43" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lamp-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3e9" />
          <stop offset="45%" stopColor="#ffcf70" />
          <stop offset="100%" stopColor="#ff6a1a" />
        </linearGradient>
        <linearGradient id="lamp-clay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0803a" />
          <stop offset="100%" stopColor="#8a3a12" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="26" r="22" fill="url(#lamp-glow)" className="animate-twinkle" style={{ animationDelay: `${delay}s`, transformOrigin: "32px 26px" }} />
      <g className="animate-flicker" style={{ transformOrigin: "32px 38px", animationDelay: `${delay}s` }}>
        <path d="M32 14c4 6 6 10 6 14a6 6 0 0 1-12 0c0-4 2-8 6-14Z" fill="url(#lamp-flame)" />
        <path d="M32 22c1.6 2.6 2.4 4.4 2.4 6a2.4 2.4 0 0 1-4.8 0c0-1.6.8-3.4 2.4-6Z" fill="#fff" opacity="0.8" />
      </g>
      <path d="M8 38c4 0 10 2 24 2s20-2 24-2c-2 10-12 16-24 16S10 48 8 38Z" fill="url(#lamp-clay)" />
      <path d="M8 38c4 0 10 2 24 2s20-2 24-2" stroke="#ffcf70" strokeWidth="1" fill="none" opacity="0.7" />
      <path d="M16 46c5 2 10 3 16 3s11-1 16-3" stroke="#ffcf70" strokeWidth="0.8" strokeDasharray="1.5 2.5" fill="none" opacity="0.6" />
    </svg>
  );
}
