"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useState, type ReactNode } from "react";

type Burst = { id: number; hearts: { x: number; y: number; r: number; s: number; e: string }[] };
const EMOJI = ["❤️", "💖", "💕", "🌸", "✨", "💛"];

/** Wraps its child in a button that releases a little burst of hearts when tapped. */
export function HeartBurst({ children, label }: { children: ReactNode; label: string }) {
  const [bursts, setBursts] = useState<Burst[]>([]);

  function fire() {
    const id = Date.now();
    const hearts = Array.from({ length: 14 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
      const dist = 70 + Math.random() * 70;
      return { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist - 30, r: (Math.random() - 0.5) * 60, s: 0.7 + Math.random() * 0.7, e: EMOJI[i % EMOJI.length] };
    });
    setBursts((b) => [...b, { id, hearts }]);
    setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 1400);
  }

  return (
    <button type="button" onClick={fire} aria-label={label} className="relative cursor-pointer transition-transform active:scale-90">
      {children}
      <span aria-hidden className="pointer-events-none absolute top-1/2 left-1/2">
        <AnimatePresence>
          {bursts.map((b) =>
            b.hearts.map((h, i) => (
              <m.span
                key={`${b.id}-${i}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 text-xl"
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.2 }}
                animate={{ x: h.x, y: h.y, opacity: 0, scale: h.s, rotate: h.r }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {h.e}
              </m.span>
            )),
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}
