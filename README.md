# Dhruvil & Lakisha · Wedding Invitation

A digital wedding invitation built with Next.js (App Router), Tailwind CSS v4, Motion and TypeScript.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (the page is fully static)
```

## Edit the details

**Everything guests see lives in [`src/config/wedding.ts`](src/config/wedding.ts).**

- `events.list`: every rasam from the kankotri (Gujarati name, start time, venue)
- `events.tithis`: the Vikram Samvat tithi shown under each day
- `venues`: Shubh Sthal and Shubh Lagna Sthal (map links are built from the address)
- `siteUrl`: set this to your final Vercel URL after deploying
- `music.src`: optional; put an mp3 in `public/audio/` and set the path

## Personalised links

Add `?to=` to the link you send each guest:

```
https://your-site.vercel.app/?to=The%20Shah%20Family
```

The envelope then greets them by name.

## Structure

```
src/
  app/                 layout (fonts, SEO, JSON-LD), page, OG image, icon, sitemap, robots, manifest
  config/wedding.ts    all content
  lib/                 calendar (.ics + Google Calendar), date formatting
  components/
    providers/         InvitationProvider: opened state, guest name, LazyMotion, reduced-motion
    invitation/        EnvelopeGate, Hero, Countdown, Story, Events, EventCard, Venue, Blessings, Nav, MusicToggle, Footer
    decor/             Toran, Mandala, Petals, Diya, Ornament (all hand-drawn SVG)
    ui/                Section, SectionHeading, Reveal, HeartBurst
```

## Deploy

Push to GitHub and import into Vercel, or run `npx vercel`. Update `siteUrl` afterwards.
