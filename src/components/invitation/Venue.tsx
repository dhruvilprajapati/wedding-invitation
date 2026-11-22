import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding, type VenueId } from "@/config/wedding";
import { formatEventDay } from "@/lib/format";

export function Venue() {
  const { venue: copy, venues, events } = wedding;
  const ids = Object.keys(venues) as VenueId[];

  return (
    <Section id="venue" labelledBy="venue-title" tone="plum">
      <SectionHeading id="venue-title" eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />

      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        {ids.map((id, i) => {
          const venue = venues[id];
          const rasams = events.list.filter((e) => e.venueId === id);
          const days = [...new Set(rasams.map((e) => formatEventDay(e.start).full))];
          return (
            <Reveal key={id} delay={i * 0.12} className="glass gold-border flex flex-col overflow-hidden rounded-[2rem]">
              <iframe
                title={`Map showing ${venue.name}`}
                src={venue.embedUrl}
                className="h-64 w-full border-0 opacity-90 grayscale-[0.25] sm:h-72"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <p lang="gu" className="font-gujarati text-lg text-gold/90">
                  ॥ {venue.labelGu} ॥
                </p>
                <p className="label mt-1 text-blush/60">{venue.label}</p>
                <h3 className="font-display mt-4 text-3xl text-cream">{venue.name}</h3>
                <p className="mt-2 font-light text-blush/80">{venue.address}</p>

                <div className="mt-6 border-t border-gold/10 pt-5">
                  <p className="label text-[0.62rem] text-gold/70">{days.join(" · ")}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {rasams.map((e) => (
                      <li key={e.id} className="rounded-full border border-gold/15 px-3 py-1.5 text-xs text-blush/80">
                        <span aria-hidden className="mr-1">
                          {e.icon}
                        </span>
                        {e.name}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-7">
                  <a className="btn-gold" href={venue.mapUrl} target="_blank" rel="noopener noreferrer">
                    Get directions ↗
                  </a>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
