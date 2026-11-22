import type { CSSProperties } from "react";

/** Deterministic pseudo-random so server and client render identical petals. */
function seeded(i: number, salt: number) {
  const x = Math.sin(i * 9301 + salt * 49297) * 233280;
  return x - Math.floor(x);
}

const COLORS = ["#ff6fa5", "#ff2e88", "#ffcf70", "#ff9f43", "#ffc6de"];

/** Rose and marigold petals drifting down. Pure CSS — no JS runs per frame. */
export function Petals({ count = 18, className }: { count?: number; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}>
      {Array.from({ length: count }, (_, i) => {
        const size = 8 + seeded(i, 1) * 12;
        const style = {
          left: `${seeded(i, 2) * 100}%`,
          width: size,
          height: size * 1.3,
          "--dur": `${11 + seeded(i, 3) * 12}s`,
          "--delay": `${-seeded(i, 4) * 20}s`,
          "--dx": `${(seeded(i, 5) - 0.5) * 220}px`,
          "--rot": `${360 + seeded(i, 6) * 540}deg`,
          "--o": `${0.45 + seeded(i, 7) * 0.45}`,
        } as CSSProperties;
        return (
          <span key={i} className="petal" style={style}>
            <svg viewBox="0 0 20 26" width="100%" height="100%">
              <path d="M10 0C16 6 20 12 18 18c-1.6 5-5 8-8 8s-6.4-3-8-8C0 12 4 6 10 0Z" fill={COLORS[i % COLORS.length]} opacity="0.9" />
              <path d="M10 3v20" stroke="#fff" strokeOpacity="0.25" strokeWidth="0.8" />
            </svg>
          </span>
        );
      })}
    </div>
  );
}
