"use client";

import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import { Mandala } from "@/components/decor/Mandala";
import { Ornament } from "@/components/decor/Ornament";
import { Petals } from "@/components/decor/Petals";
import { Toran } from "@/components/decor/Toran";
import { useInvitation } from "@/components/providers/InvitationProvider";
import { HeartBurst } from "@/components/ui/HeartBurst";
import { wedding } from "@/config/wedding";

const silk = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const { opened } = useInvitation();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mandalaY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const show = (delay: number) => ({
    initial: { opacity: 0, y: 24, filter: "blur(6px)" },
    animate: opened ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined,
    transition: { duration: 1.2, delay, ease: silk },
  });

  const { groom, bride } = wedding.couple;

  return (
    <header ref={ref} id="top" className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pt-28 pb-24 text-center">
      {/* Backdrop */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgb(74_10_51/0.9),transparent_65%)]" />
      <div aria-hidden className="bg-bandhani absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <m.div aria-hidden style={{ y: mandalaY }} className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <Mandala className="text-gold/[0.09] animate-spin-slower w-[min(150vw,1000px)]" />
      </m.div>
      <Petals count={20} />

      <m.div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[90px] sm:h-[110px]"
        initial={{ y: -120 }}
        animate={opened ? { y: 0 } : undefined}
        transition={{ duration: 1.6, ease: silk, delay: 0.1 }}
      >
        <Toran className="h-full w-full drop-shadow-[0_8px_12px_rgb(0_0_0/0.4)]" />
      </m.div>

      <m.div style={{ y: contentY, opacity: fade }} className="relative z-10 flex max-w-4xl flex-col items-center">
        <m.div {...show(0.3)} lang="gu" className="font-gujarati flex flex-col gap-1 text-base text-gold/90 sm:text-lg">
          {wedding.hero.blessings.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </m.div>

        <m.p {...show(0.5)} className="label mt-8 text-blush/80">
          Together with their families
        </m.p>
        <m.p {...show(0.6)} className="font-display mt-3 max-w-md text-base text-blush/70 italic sm:text-lg">
          {wedding.hero.invitationLine}
        </m.p>

        <h1 className="sr-only">
          {groom.full} and {bride.full} — Wedding Invitation
        </h1>
        <div aria-hidden className="mt-6 flex flex-col items-center gap-1 sm:mt-8 md:flex-row md:gap-8">
          <m.span {...show(0.8)} className="font-display text-foil text-6xl leading-none font-semibold sm:text-7xl md:text-[5.5rem] lg:text-[6.5rem] xl:text-9xl">
            {groom.first}
          </m.span>
          <m.span
            initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
            animate={opened ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
            transition={{ duration: 1.4, delay: 1.1, ease: silk }}
            className="relative"
          >
            <HeartBurst label="Send the couple some love">
              <span className="font-script text-rani block px-2 text-6xl leading-none sm:text-7xl md:text-8xl">&amp;</span>
            </HeartBurst>
          </m.span>
          <m.span {...show(1.0)} className="font-display text-foil text-6xl leading-none font-semibold sm:text-7xl md:text-[5.5rem] lg:text-[6.5rem] xl:text-9xl">
            {bride.first}
          </m.span>
        </div>

        <m.div {...show(1.4)} className="mt-10 flex flex-col items-center">
          <Ornament className="w-56 text-gold/70" />
          <p className="font-label mt-5 text-xl tracking-[0.4em] text-gold-soft sm:text-2xl">{wedding.date.short}</p>
          <p lang="gu" className="font-gujarati mt-4 text-base text-blush/80 sm:text-lg">
            {groom.gu} <span className="text-gold/70">ના શુભ લગ્ન</span> {bride.gu}
          </p>
          <p className="label mt-3 text-blush/70">
            {wedding.date.display}
            {wedding.date.city && ` · ${wedding.date.city}`}
          </p>
        </m.div>

        <m.p {...show(1.6)} className="mt-8 max-w-xl text-sm leading-relaxed font-light text-blush/70 sm:text-base">
          {wedding.hero.tagline}
        </m.p>

        <m.div {...show(1.8)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href="#celebrations" className="btn-gold">
            View rasams
          </a>
          <a href="#venue" className="btn-ghost">
            Venues
          </a>
        </m.div>
      </m.div>

      <m.a
        href="#countdown"
        aria-label="Scroll to continue"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-gold/60"
        initial={{ opacity: 0 }}
        animate={opened ? { opacity: 1, y: [0, 8, 0] } : undefined}
        transition={{ opacity: { delay: 2.4 }, y: { duration: 2, repeat: Infinity, ease: "easeInOut" } }}
      >
        <svg width="22" height="34" viewBox="0 0 22 34" fill="none" aria-hidden>
          <rect x="1" y="1" width="20" height="32" rx="10" stroke="currentColor" />
          <circle cx="11" cy="10" r="2.5" fill="currentColor" />
        </svg>
      </m.a>
    </header>
  );
}
