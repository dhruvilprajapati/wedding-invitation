"use client";

import { EventCard } from "@/components/invitation/EventCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding, type WeddingEvent } from "@/config/wedding";
import { buildIcs, downloadIcs } from "@/lib/calendar";
import { coupleTitle, dateKey, formatEventDay } from "@/lib/format";

const ORDINALS = ["One", "Two", "Three", "Four", "Five", "Six", "Seven"];

/** Groups events by their local calendar day, preserving order. */
function byDay(events: WeddingEvent[]) {
  const groups = new Map<string, WeddingEvent[]>();
  for (const e of events) {
    const key = dateKey(e.start);
    groups.set(key, [...(groups.get(key) ?? []), e]);
  }
  return [...groups.entries()];
}

export function Events() {
  const { events } = wedding;
  const days = byDay(events.list);
  let cardIndex = 0;

  return (
    <Section id="celebrations" labelledBy="celebrations-title" tone="festive">
      <SectionHeading id="celebrations-title" eyebrow={events.eyebrow} eyebrowGu={events.eyebrowGu} title={events.title} intro={events.intro} />

      <Reveal className="mt-8 flex justify-center">
        <button
          type="button"
          className="btn-ghost"
          onClick={() => downloadIcs("wedding-celebrations.ics", buildIcs(events.list, coupleTitle(), wedding.siteUrl))}
        >
          Add every rasam to my calendar
        </button>
      </Reveal>

      <div className="mt-16 space-y-20">
        {days.map(([key, list], d) => (
          <div key={key}>
            <Reveal className="mb-10 flex items-center gap-5">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/40" />
              <h3 className="text-center">
                <span className="label block text-rose">Day {ORDINALS[d] ?? d + 1}</span>
                <span className="font-display mt-2 block text-xl text-cream italic sm:text-2xl">{formatEventDay(list[0].start).full}</span>
                {events.tithis[key] && (
                  <span lang="gu" className="font-gujarati mt-1.5 block text-sm text-gold/70">
                    {events.tithis[key]}
                  </span>
                )}
              </h3>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/40" />
            </Reveal>
            <div className="flex flex-wrap justify-center gap-6">
              {list.map((event) => (
                <EventCard key={event.id} event={event} index={cardIndex++} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
