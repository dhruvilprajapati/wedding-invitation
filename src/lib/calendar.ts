import { wedding, type WeddingEvent } from "@/config/wedding";

/** 2027-02-02T10:00:00+05:30 → 20270202T043000Z */
function toCalendarStamp(iso: string) {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function location(event: WeddingEvent) {
  const venue = wedding.venues[event.venueId];
  return `${venue.name}, ${venue.address}`;
}

/** The printed card gives start times only, so calendar entries default to two hours. */
function endOf(event: WeddingEvent) {
  return event.end ?? new Date(new Date(event.start).getTime() + 2 * 3_600_000).toISOString();
}

export function googleCalendarUrl(event: WeddingEvent, titlePrefix: string) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${titlePrefix} · ${event.name}`,
    dates: `${toCalendarStamp(event.start)}/${toCalendarStamp(endOf(event))}`,
    details: event.description,
    location: location(event),
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function escapeIcs(text: string) {
  return text.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

export function buildIcs(events: WeddingEvent[], titlePrefix: string, url: string) {
  const now = toCalendarStamp(new Date().toISOString());
  const body = events.flatMap((e) => [
    "BEGIN:VEVENT",
    `UID:${e.id}@${new URL(url).host}`,
    `DTSTAMP:${now}`,
    `DTSTART:${toCalendarStamp(e.start)}`,
    `DTEND:${toCalendarStamp(endOf(e))}`,
    `SUMMARY:${escapeIcs(`${titlePrefix} · ${e.name}`)}`,
    `DESCRIPTION:${escapeIcs(e.description)}`,
    `LOCATION:${escapeIcs(location(e))}`,
    `URL:${url}`,
    "END:VEVENT",
  ]);
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//EN", "CALSCALE:GREGORIAN", ...body, "END:VCALENDAR"].join("\r\n");
}

export function downloadIcs(filename: string, ics: string) {
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const href = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}
