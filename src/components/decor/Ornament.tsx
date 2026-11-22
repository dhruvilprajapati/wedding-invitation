/** A thin gold flourish: lines, a lotus bud and two dots. Inherits color from text. */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 24" fill="none" aria-hidden className={className}>
      <path d="M2 12h86" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" opacity="0.6" />
      <path d="M152 12h86" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" opacity="0.6" />
      <circle cx="94" cy="12" r="1.6" fill="currentColor" />
      <circle cx="146" cy="12" r="1.6" fill="currentColor" />
      <path d="M120 3c4 4 6 6.5 6 9s-2.5 6-6 9c-3.5-3-6-6.5-6-9s2-5 6-9Z" stroke="currentColor" strokeWidth="0.9" />
      <path d="M120 8c7-2 12 0 15 4-3 4-8 6-15 4m0-8c-7-2-12 0-15 4 3 4 8 6 15 4" stroke="currentColor" strokeWidth="0.8" opacity="0.8" />
    </svg>
  );
}
