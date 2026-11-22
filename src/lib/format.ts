import { wedding } from "@/config/wedding";

const tz = wedding.timeZone;

export function formatEventDay(iso: string) {
  const d = new Date(iso);
  return {
    weekday: new Intl.DateTimeFormat("en-IN", { weekday: "long", timeZone: tz }).format(d),
    day: new Intl.DateTimeFormat("en-IN", { day: "2-digit", timeZone: tz }).format(d),
    month: new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: tz }).format(d),
    full: new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: tz }).format(d),
  };
}

export function formatTime(iso: string) {
  const fmt = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: tz });
  return fmt.format(new Date(iso)).replace(/\s?(am|pm)/gi, (m) => ` ${m.trim().toUpperCase()}`);
}

/** Local calendar date as YYYY-MM-DD */
export function dateKey(iso: string) {
  return new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: tz }).format(new Date(iso));
}

export function coupleTitle() {
  return `${wedding.couple.groom.first} & ${wedding.couple.bride.first}`;
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
