const round = (n: number) => Math.round(n * 100) / 100;

function ring(count: number, radius: number, petalLength: number, petalWidth: number) {
  return Array.from({ length: count }, (_, i) => {
    const angle = (360 / count) * i;
    const tip = radius + petalLength;
    const d = `M0 ${-radius} C ${petalWidth} ${round(-radius - petalLength * 0.4)}, ${petalWidth * 0.6} ${round(-tip + 4)}, 0 ${-tip} C ${-petalWidth * 0.6} ${round(-tip + 4)}, ${-petalWidth} ${round(-radius - petalLength * 0.4)}, 0 ${-radius} Z`;
    return <path key={i} d={d} transform={`rotate(${angle})`} />;
  });
}

function dots(count: number, radius: number, r: number) {
  return Array.from({ length: count }, (_, i) => {
    const a = ((Math.PI * 2) / count) * i;
    return <circle key={i} cx={round(Math.cos(a) * radius)} cy={round(Math.sin(a) * radius)} r={r} fill="currentColor" stroke="none" />;
  });
}

/** A generated line-art mandala. Color comes from `currentColor`. */
export function Mandala({ className }: { className?: string }) {
  return (
    <svg viewBox="-250 -250 500 500" fill="none" stroke="currentColor" aria-hidden className={className}>
      <g strokeWidth="0.8">
        <circle r="34" />
        <circle r="40" strokeDasharray="2 4" />
        {ring(12, 40, 34, 14)}
        <circle r="80" />
        {dots(36, 88, 1.4)}
        {ring(18, 96, 42, 13)}
        <circle r="142" strokeDasharray="1 5" />
        {ring(24, 146, 50, 12)}
        <circle r="202" />
        {dots(60, 212, 1.2)}
        {ring(36, 218, 26, 8)}
        <circle r="246" opacity="0.6" />
      </g>
    </svg>
  );
}
