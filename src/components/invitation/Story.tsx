"use client";

import { useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding } from "@/config/wedding";
import { cn } from "@/lib/format";

export function Story() {
  const { story } = wedding;
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <Section id="story" labelledBy="story-title" tone="plum">
      <SectionHeading id="story-title" eyebrow={story.eyebrow} title={story.title} intro={story.intro} />

      <ol ref={listRef} className="relative mx-auto mt-20 max-w-5xl">
        {/* The thread that fills with gold as you read */}
        <div aria-hidden className="absolute top-0 bottom-0 left-6 w-px bg-gold/15 md:left-1/2 md:-translate-x-1/2" />
        <m.div
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute top-0 bottom-0 left-6 w-px origin-top bg-gradient-to-b from-gold-soft via-gold to-rani shadow-[0_0_12px_rgb(255_207_112/0.6)] md:left-1/2 md:-translate-x-1/2"
        />

        {story.chapters.map((chapter, i) => {
          const right = i % 2 === 1;
          const last = i === story.chapters.length - 1;
          return (
            <li key={chapter.title} className="relative grid grid-cols-[3rem_1fr] gap-5 pb-14 last:pb-0 md:grid-cols-[1fr_4rem_1fr] md:gap-8 md:pb-20">
              <m.div
                className={cn(
                  "relative z-10 col-start-1 row-start-1 grid size-12 place-items-center rounded-full text-xl md:col-start-2 md:size-16 md:text-2xl",
                  last ? "bg-gradient-to-br from-rani to-magenta shadow-[0_0_30px_rgb(255_46_136/0.5)]" : "glass gold-border bg-plum",
                )}
                initial={{ scale: 0, rotate: -45 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                transition={{ type: "spring", stiffness: 220, damping: 16 }}
              >
                <span aria-hidden>{chapter.icon}</span>
              </m.div>

              <m.article
                className={cn(
                  "glass gold-border col-start-2 row-start-1 rounded-3xl p-6 sm:p-8",
                  right ? "md:col-start-3" : "md:col-start-1 md:text-right",
                )}
                initial={{ opacity: 0, x: right ? 40 : -40, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="label text-gold/80">{chapter.date}</p>
                <h3 className="font-display mt-3 text-2xl text-cream sm:text-3xl">{chapter.title}</h3>
                <p className="mt-3 leading-relaxed font-light text-blush/80">{chapter.body}</p>
              </m.article>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
