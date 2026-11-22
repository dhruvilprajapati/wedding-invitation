"use client";

import * as m from "motion/react-m";
import { useEffect, useId, useRef, useState } from "react";
import type { WeddingEvent } from "@/config/wedding";
import { buildIcs, downloadIcs, googleCalendarUrl } from "@/lib/calendar";
import { cn, coupleTitle, formatEventDay, formatTime } from "@/lib/format";
import { wedding } from "@/config/wedding";

function CalendarMenu({ event }: { event: WeddingEvent }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button type="button" className="btn-ghost" aria-expanded={open} aria-controls={menuId} onClick={() => setOpen((o) => !o)}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M3 10h18M8 3v4M16 3v4" />
        </svg>
        Save the date
      </button>
      {open && (
        <div id={menuId} className="glass absolute bottom-full left-0 z-20 mb-2 flex w-52 flex-col overflow-hidden rounded-2xl bg-night/95 py-1 text-sm">
          <a
            className="px-4 py-2.5 text-blush/90 hover:bg-gold/10"
            href={googleCalendarUrl(event, coupleTitle())}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Google Calendar
          </a>
          <button
            type="button"
            className="px-4 py-2.5 text-left text-blush/90 hover:bg-gold/10"
            onClick={() => {
              downloadIcs(`${event.id}.ics`, buildIcs([event], coupleTitle(), wedding.siteUrl));
              setOpen(false);
            }}
          >
            Apple / Outlook (.ics)
          </button>
        </div>
      )}
    </div>
  );
}

export function EventCard({ event, index }: { event: WeddingEvent; index: number }) {
  const day = formatEventDay(event.start);
  const venue = wedding.venues[event.venueId];
  const headingId = `event-${event.id}`;

  return (
    <m.article
      aria-labelledby={headingId}
      className={cn(
        "glass gold-border group relative flex w-full flex-col rounded-[2rem] p-7 sm:p-8 md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]",
        event.highlight && "bg-gradient-to-br from-wine/60 to-plum/40 shadow-[0_30px_90px_-30px_rgb(255_46_136/0.45)]",
      )}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {event.highlight && <span className="label absolute -top-3 right-7 rounded-full bg-rani px-3 py-1 text-[0.6rem] text-cream">Shubh Muhurat</span>}

      <div className="flex items-start justify-between gap-4">
        <div className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-gold-soft/20 to-rani/10 text-2xl ring-1 ring-gold/30 transition-transform duration-500 group-hover:rotate-12">
          <span aria-hidden>{event.icon}</span>
        </div>
        <div className="text-right">
          <p className="font-display text-foil text-4xl leading-none font-semibold">{day.day}</p>
          <p className="label mt-1 text-[0.62rem] text-blush/70">
            {day.month} · {day.weekday.slice(0, 3)}
          </p>
        </div>
      </div>

      <p lang="gu" className="font-gujarati mt-6 text-sm text-gold/80">
        ॥ {event.traditionalName} ॥
      </p>
      <h4 id={headingId} className="font-display mt-1 text-2xl text-cream sm:text-[1.7rem]">
        {event.name}
      </h4>

      <dl className="mt-4 space-y-1.5 text-sm text-blush/80">
        <div className="flex gap-2">
          <dt className="sr-only">Time</dt>
          <dd className="flex items-center gap-2">
            <span aria-hidden className="text-gold/70">◷</span>
            <time dateTime={event.start}>{formatTime(event.start)}</time>
          </dd>
        </div>
        <div className="flex gap-2">
          <dt className="sr-only">Venue</dt>
          <dd className="flex items-start gap-2">
            <span aria-hidden className="text-gold/70">⌖</span>
            <span>
              {venue.name}
              <span lang="gu" className="font-gujarati ml-2 text-xs text-gold/60">
                {venue.labelGu}
              </span>
            </span>
          </dd>
        </div>
      </dl>

      <p className="mt-5 flex-1 text-[0.95rem] leading-relaxed font-light text-blush/75">{event.description}</p>

      {event.inviteNote && (
        <p className="mt-6 flex items-center gap-2 border-t border-gold/10 pt-5 text-xs text-gold-soft/90">
          <span aria-hidden>🙏</span>
          {event.inviteNote}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        <CalendarMenu event={event} />
        <a className="btn-ghost" href={venue.mapUrl} target="_blank" rel="noopener noreferrer">
          Directions ↗
        </a>
      </div>
    </m.article>
  );
}
