/**
 * A Gujarati "toran" — a garland of marigolds and mango leaves strung across a doorway
 * to welcome guests. Drawn procedurally so it stays crisp at any width.
 */
const W = 1200;
const SWAGS = 8;
const SWAG_W = W / SWAGS;
const r = (n: number) => Math.round(n * 10) / 10;

function Marigold({ x, y, size = 9, tone = 0 }: { x: number; y: number; size?: number; tone?: number }) {
  const outer = tone % 2 ? "#ff9f43" : "#ffb23f";
  const inner = tone % 2 ? "#ffcf70" : "#ff8a2a";
  return (
    <g transform={`translate(${r(x)} ${r(y)})`}>
      <circle r={size} fill={outer} />
      <circle r={size * 0.72} fill={inner} opacity="0.9" />
      <circle r={size * 0.4} fill="#c2410c" opacity="0.55" />
    </g>
  );
}

function Leaf({ x, y, rotate = 0 }: { x: number; y: number; rotate?: number }) {
  return (
    <path
      transform={`translate(${r(x)} ${r(y)}) rotate(${rotate})`}
      d="M0 0 C 7 8, 7 22, 0 32 C -7 22, -7 8, 0 0 Z"
      fill="#3f7d4e"
      stroke="#9bc48a"
      strokeWidth="0.6"
    />
  );
}

export function Toran({ className }: { className?: string }) {
  const swags = Array.from({ length: SWAGS }, (_, i) => {
    const x0 = i * SWAG_W;
    const flowers = Array.from({ length: 9 }, (_, k) => {
      const t = k / 8;
      // Quadratic bezier from (x0, 14) via (x0 + w/2, 74) to (x0 + w, 14)
      const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * (x0 + SWAG_W / 2) + t ** 2 * (x0 + SWAG_W);
      const y = (1 - t) ** 2 * 14 + 2 * (1 - t) * t * 74 + t ** 2 * 14;
      return <Marigold key={k} x={x} y={y} size={k % 2 ? 8 : 9.5} tone={k + i} />;
    });
    const mid = x0 + SWAG_W / 2;
    return (
      <g key={i}>
        <Leaf x={mid - 10} y={46} rotate={18} />
        <Leaf x={mid + 10} y={46} rotate={-18} />
        <Leaf x={mid} y={48} />
        {flowers}
      </g>
    );
  });

  const strands = Array.from({ length: SWAGS + 1 }, (_, i) => {
    const x = i * SWAG_W;
    return (
      <g key={i} className="animate-sway" style={{ transformOrigin: `${x}px 10px`, animationDelay: `${(i % 4) * -1.4}s` }}>
        <line x1={x} y1={10} x2={x} y2={98} stroke="#ffcf70" strokeWidth="0.8" opacity="0.5" />
        <Marigold x={x} y={30} size={8} tone={i} />
        <Marigold x={x} y={50} size={7.5} tone={i + 1} />
        <Marigold x={x} y={70} size={7} tone={i} />
        <circle cx={x} cy={86} r={3.4} fill="#ffcf70" />
        <path d={`M${x} 90 l -4 10 h 8 Z`} fill="#c2185b" />
      </g>
    );
  });

  return (
    <svg viewBox={`0 0 ${W} 110`} preserveAspectRatio="xMidYMin slice" aria-hidden className={className}>
      <line x1="0" y1="10" x2={W} y2="10" stroke="#ffcf70" strokeWidth="1.2" opacity="0.6" />
      {swags}
      {strands}
    </svg>
  );
}
