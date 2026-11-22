"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import { Mandala } from "@/components/decor/Mandala";
import { Ornament } from "@/components/decor/Ornament";
import { useInvitation } from "@/components/providers/InvitationProvider";
import { wedding } from "@/config/wedding";

const silk = [0.16, 1, 0.3, 1] as const;
type Stage = "sealed" | "opening" | "revealed";

/**
 * Full-screen envelope shown before the invitation. Breaking the wax seal opens the flap,
 * slides the card out and lifts the whole envelope away to reveal the site beneath.
 * The real content is always rendered underneath, so crawlers and no-JS visitors still see it.
 */
export function EnvelopeGate() {
  const { opened, open, guestName } = useInvitation();
  const [stage, setStage] = useState<Stage>("sealed");
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (opened) return;
    document.documentElement.style.overflow = "hidden";
    buttonRef.current?.focus({ preventScroll: true });
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [opened]);

  function breakSeal() {
    if (stage !== "sealed") return;
    setStage("opening");
    window.dispatchEvent(new Event("invitation:seal-broken"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => setStage("revealed"), reduced ? 50 : 1500);
    setTimeout(open, reduced ? 100 : 2700);
  }

  const isOpen = stage !== "sealed";
  const { groom, bride } = wedding.couple;

  return (
    <AnimatePresence>
      {!opened && (
        <m.div
          key="gate"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gate-title"
          className="envelope-gate bg-void fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-5"
          exit={{ opacity: 0, scale: 1.08, filter: "blur(8px)" }}
          transition={{ duration: 1, ease: silk }}
        >
          {/* Atmosphere */}
          <div aria-hidden className="bg-bandhani absolute inset-0 opacity-50" />
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(194_24_91/0.35),transparent_60%)]" />
          <Mandala className="text-gold/[0.07] animate-spin-slower pointer-events-none absolute top-1/2 left-1/2 w-[150vmax] max-w-none -translate-x-1/2 -translate-y-1/2" />

          <m.div
            className="relative z-10 flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? -20 : 0 }}
            transition={{ duration: 0.9, ease: silk, delay: isOpen ? 0 : 0.2 }}
          >
            <p className="label text-gold/80">{wedding.envelope.eyebrow}</p>
            <h2 id="gate-title" className="font-display mt-3 text-2xl italic text-cream sm:text-3xl">
              Dear <span className="text-foil not-italic font-semibold">{guestName ?? wedding.envelope.defaultGuest}</span>
            </h2>
          </m.div>

          {/* Envelope */}
          <m.div
            className="relative z-10 mt-10 w-[min(86vw,460px)] [perspective:1400px]"
            initial={{ opacity: 0, y: 40, rotate: -2 }}
            animate={{ opacity: 1, y: stage === "revealed" ? 40 : 0, rotate: isOpen ? 0 : -2 }}
            transition={{ duration: 1.1, ease: silk }}
          >
            <div className="relative aspect-[1.48] w-full">
              {/* Back of envelope */}
              <div className="absolute inset-0 rounded-md bg-gradient-to-br from-wine to-plum shadow-[0_40px_90px_-20px_rgb(0_0_0/0.8)] ring-1 ring-gold/30" />

              {/* The card that slides out */}
              <m.div
                className="absolute inset-x-[6%] top-[6%] bottom-[6%] flex flex-col items-center justify-center rounded-sm bg-cream text-night shadow-xl"
                initial={false}
                animate={{ y: stage === "revealed" ? "-62%" : isOpen ? "-18%" : "0%", zIndex: stage === "revealed" ? 30 : 10 }}
                transition={{ duration: 1.1, ease: silk, delay: isOpen && stage !== "revealed" ? 0.55 : 0 }}
              >
                <div className="bg-bandhani absolute inset-2 rounded-sm opacity-40 ring-1 ring-gold-deep/40" />
                <p className="label relative text-[0.6rem] text-magenta">The wedding of</p>
                <p className="font-script relative mt-1 text-4xl text-magenta sm:text-5xl">
                  {groom.first} <span className="text-gold-deep">&amp;</span> {bride.first}
                </p>
                <Ornament className="relative mt-2 w-28 text-gold-deep" />
                <p className="font-label relative mt-2 text-xs tracking-[0.3em] text-night/70">{wedding.date.short}</p>
              </m.div>

              {/* Front pocket */}
              <div
                className="absolute inset-0 z-20 rounded-md bg-gradient-to-t from-plum to-wine"
                style={{ clipPath: "polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%)" }}
              >
                <div className="bg-bandhani absolute inset-0 opacity-40" />
                <p className="font-script absolute inset-x-0 bottom-[6%] text-center text-xl text-gold/50 sm:text-2xl">With love</p>
              </div>
              <svg aria-hidden viewBox="0 0 100 68" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-20 h-full w-full">
                <path d="M0 0 L50 36.5 L100 0" fill="none" stroke="#ffcf70" strokeOpacity="0.35" strokeWidth="0.3" />
              </svg>

              {/* Flap */}
              <m.div
                className="absolute inset-x-0 top-0 h-[58%] origin-top [transform-style:preserve-3d]"
                initial={false}
                animate={{ rotateX: isOpen ? 180 : 0, zIndex: isOpen ? 5 : 25 }}
                transition={{ rotateX: { duration: 0.9, ease: [0.65, 0, 0.35, 1] }, zIndex: { delay: isOpen ? 0.45 : 0 } }}
              >
                <div
                  className="absolute inset-0 bg-gradient-to-b from-wine to-[#5a0f3f] [backface-visibility:hidden]"
                  style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
                >
                  <div className="bg-bandhani absolute inset-0 opacity-50" />
                </div>
                <div
                  className="absolute inset-0 bg-plum [backface-visibility:hidden] [transform:rotateX(180deg)]"
                  style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
                />
              </m.div>

              {/* Wax seal */}
              <AnimatePresence>
                {!isOpen && (
                  <m.button
                    ref={buttonRef}
                    type="button"
                    onClick={breakSeal}
                    aria-label={`${wedding.envelope.cta} to open the invitation`}
                    className="group absolute top-[58%] left-1/2 z-40 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full sm:size-24"
                    exit={{ scale: 1.5, opacity: 0, rotate: 25 }}
                    transition={{ duration: 0.45, ease: silk }}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.92 }}
                  >
                    <span className="absolute inset-0 rounded-full bg-rani/40 blur-xl transition-opacity group-hover:opacity-100 animate-pulse" />
                    <svg viewBox="0 0 100 100" className="relative h-full w-full drop-shadow-[0_6px_10px_rgb(0_0_0/0.5)]">
                      <defs>
                        <radialGradient id="wax" cx="35%" cy="30%" r="75%">
                          <stop offset="0%" stopColor="#ff4f9a" />
                          <stop offset="55%" stopColor="#c2185b" />
                          <stop offset="100%" stopColor="#6e0b34" />
                        </radialGradient>
                      </defs>
                      <path
                        d="M50 3c7 0 9 4 15 5s10-1 14 4 1 9 5 14 8 6 8 13-5 9-5 15 5 9 1 15-9 4-13 8-4 10-11 12-9-3-14-3-9 5-15 3-6-8-11-12-12-2-14-8 3-9 2-15-6-8-4-14 8-6 11-11 0-10 5-13 9 1 14-1 5-5 12-5Z"
                        fill="url(#wax)"
                      />
                      <circle cx="50" cy="50" r="31" fill="none" stroke="#ffcf70" strokeOpacity="0.55" strokeWidth="1.2" />
                      <circle cx="50" cy="50" r="27" fill="none" stroke="#ffcf70" strokeOpacity="0.3" strokeWidth="0.6" strokeDasharray="1 2.5" />
                      <text x="50" y="58" textAnchor="middle" fill="#ffe9b0" style={{ fontFamily: "var(--font-script)", fontSize: 26 }}>
                        {groom.first[0]}&amp;{bride.first[0]}
                      </text>
                    </svg>
                  </m.button>
                )}
              </AnimatePresence>
            </div>
          </m.div>

          <m.p
            className="label relative z-10 mt-10 text-blush/70"
            animate={{ opacity: isOpen ? 0 : [0.45, 1, 0.45] }}
            transition={isOpen ? { duration: 0.3 } : { duration: 2.4, repeat: Infinity }}
          >
            {wedding.envelope.cta}
          </m.p>
        </m.div>
      )}
    </AnimatePresence>
  );
}
