"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useState } from "react";
import { Lamp } from "@/components/decor/Lamp";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/config/wedding";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function remaining(target: number): Parts {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

function Unit({ value, label }: { value: number | null; label: string }) {
  const text = value === null ? "--" : String(value).padStart(2, "0");
  return (
    <div className="glass gold-border flex w-[4.6rem] flex-col items-center rounded-2xl py-4 sm:w-28 sm:py-6">
      <span className="relative h-10 overflow-hidden sm:h-14" aria-hidden>
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span
            key={text}
            className="font-display text-foil block text-4xl leading-10 font-semibold tabular-nums sm:text-5xl sm:leading-14"
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {text}
          </m.span>
        </AnimatePresence>
      </span>
      <span className="label mt-2 text-[0.6rem] text-blush/70 sm:text-[0.68rem]">{label}</span>
    </div>
  );
}

export function Countdown() {
  const target = new Date(wedding.date.iso).getTime();
  // null until mounted, so server and client markup match
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    const tick = () => setParts(remaining(target));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const done = parts !== null && parts.days + parts.hours + parts.minutes + parts.seconds === 0;

  return (
    <section id="countdown" aria-labelledby="countdown-title" className="relative px-5 py-20 sm:py-28">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <div className="flex items-end gap-4">
          <Lamp className="size-10 sm:size-12" />
          <p className="label text-gold/80">Counting down to forever</p>
          <Lamp className="size-10 sm:size-12" delay={0.8} />
        </div>
        <h2 id="countdown-title" className="font-display mt-4 text-3xl text-cream italic sm:text-4xl">
          {done ? "Today, we say “forever”." : "Until we say “I do”"}
        </h2>
        <div
          className="mt-10 flex gap-2.5 sm:gap-5"
          role="timer"
          aria-live="off"
          aria-label={parts ? `${parts.days} days, ${parts.hours} hours and ${parts.minutes} minutes to go` : "Countdown to the wedding"}
        >
          <Unit value={parts?.days ?? null} label="Days" />
          <Unit value={parts?.hours ?? null} label="Hours" />
          <Unit value={parts?.minutes ?? null} label="Minutes" />
          <Unit value={parts?.seconds ?? null} label="Seconds" />
        </div>
      </Reveal>
    </section>
  );
}
