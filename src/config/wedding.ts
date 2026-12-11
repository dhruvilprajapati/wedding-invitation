/**
 * ─────────────────────────────────────────────────────────────
 *  THE ONLY FILE YOU NEED TO EDIT.
 *  Every name, date, venue and line of copy on the site lives here.
 *  Event schedule and venues follow the printed invitation card.
 * ─────────────────────────────────────────────────────────────
 */

export type Venue = {
  /** Short label, e.g. "Family Home" */
  label: string;
  name: string;
  address: string;
  /** Google Maps link. Built from the address by default. */
  mapUrl: string;
  /** Google Maps embed src. Built from the address by default. */
  embedUrl: string;
};

export type WeddingEvent = {
  id: string;
  name: string;
  /** ISO 8601 with timezone offset, e.g. "2027-02-02T11:00:00+05:30" */
  start: string;
  /** Optional — the printed card lists start times only. Calendar entries default to 2 hours. */
  end?: string;
  description: string;
  venueId: VenueId;
  /** Emoji used as the card's medallion */
  icon: string;
  /** Shown as a small note, e.g. when the whole family is invited */
  inviteNote?: string;
  highlight?: boolean;
};

const maps = (query: string) => ({
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
  embedUrl: `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`,
});

const venues = {
  home: {
    label: "Family Home",
    name: "Swaminarayan Park",
    address: "D-44, Swaminarayan Park Vibhag-1, Karnavati Chowkdi, Vastral, Ahmedabad",
    ...maps("Swaminarayan Park Vibhag 1, Karnavati Chowkdi, Vastral, Ahmedabad"),
  },
  wedding: {
    label: "Wedding Venue",
    name: "Variya Prajapati Milan Mandir",
    address: "Rajendrapark Road, Odhav, Ahmedabad",
    ...maps("Variya Prajapati Milan Mandir, Rajendrapark Road, Odhav, Ahmedabad"),
  },
} satisfies Record<string, Venue>;

export type VenueId = keyof typeof venues;

const FAMILY_INVITED = "You & your family are warmly invited";

export const wedding = {
  siteUrl: "https://dhruvil-weds-lakisha.vercel.app", // TODO: update after deploying

  couple: {
    groom: { first: "Dhruvil", full: "Dhruvil" },
    bride: { first: "Lakisha", full: "Lakisha" },
    monogram: "D & L",
    hashtag: "#DhruvilWedsLakisha",
  },

  /** The wedding ceremony — drives the countdown and hero date */
  date: {
    iso: "2027-02-02T11:00:00+05:30",
    display: "Tuesday, 2nd February 2027",
    short: "02 · 02 · 2027",
    city: "Ahmedabad",
  },

  timeZone: "Asia/Kolkata",

  hero: {
    blessings: ["With the blessings of our families"],
    invitationLine: "request the honour of your presence at the wedding of",
    tagline:
      "Two hearts, one promise, and a forever that begins with you there.",
  },

  envelope: {
    eyebrow: "You are cordially invited",
    defaultGuest: "Our Dearest Family & Friends",
    cta: "Break the seal",
  },

  venues,

  events: {
    eyebrow: "Celebrations",
    title: "Join us for every celebration",
    intro: "Three joyful days of ceremonies, music and blessings. Come for one, stay for all.",
    list: [
      {
        id: "engagement",
        name: "Engagement Ceremony",
        start: "2027-01-31T09:00:00+05:30",
        description: "The engagement ceremony, where two families formally come together and the celebrations begin.",
        venueId: "home",
        icon: "💐",
      },
      {
        id: "opening-prayer",
        name: "Opening Prayer",
        start: "2027-02-01T07:00:00+05:30",
        description: "A quiet morning prayer asking for blessings, so that every ceremony ahead goes smoothly.",
        venueId: "home",
        icon: "🪔",
      },
      {
        id: "canopy-blessing",
        name: "Canopy Blessing",
        start: "2027-02-01T09:00:00+05:30",
        description: "The wedding canopy is blessed and raised, marking the formal start of the wedding ceremonies.",
        venueId: "home",
        icon: "🛕",
      },
      {
        id: "family-lunch",
        name: "Family Lunch",
        start: "2027-02-01T12:00:00+05:30",
        description: "A festive lunch together, because no celebration is complete without a feast.",
        venueId: "home",
        icon: "🍽️",
        inviteNote: FAMILY_INVITED,
      },
      {
        id: "turmeric-ceremony",
        name: "Turmeric Ceremony",
        start: "2027-02-01T15:00:00+05:30",
        description: "Turmeric, laughter and blessings for the groom. Wear something you don't mind turning yellow.",
        venueId: "home",
        icon: "🌼",
      },
      {
        id: "dance-night",
        name: "Dance Night",
        start: "2027-02-01T20:00:00+05:30",
        description: "Music, lights and a dance floor that won't stay empty. Bring your best moves.",
        venueId: "home",
        icon: "💃🏻",
        highlight: true,
      },
      {
        id: "grooms-procession",
        name: "Groom's Procession",
        start: "2027-02-02T06:00:00+05:30",
        description: "The groom's procession sets out for the wedding venue with music, dancing and the whole family.",
        venueId: "home",
        icon: "🥁",
        inviteNote: FAMILY_INVITED,
      },
      {
        id: "wedding-ceremony",
        name: "Wedding Ceremony",
        start: "2027-02-02T11:00:00+05:30",
        description: "The moment the bride and groom are joined in marriage, followed by seven sacred vows.",
        venueId: "wedding",
        icon: "💍",
        highlight: true,
      },
    ] satisfies WeddingEvent[] as WeddingEvent[],
  },

  venue: {
    eyebrow: "Getting There",
    title: "Venues",
    intro: "Every celebration before the wedding day takes place at the family home. The wedding ceremony is at the wedding venue.",
  },

  blessings: {
    heading: "Your presence is our good fortune",
    body: "This auspicious occasion would be incomplete without you. Please join us and bless the couple as they begin their new life together.",
    signoff: "With love,",
  },

  /**
   * Optional background music. Drop an mp3 into /public/audio and set the path,
   * e.g. "/audio/our-song.mp3". Leave empty to hide the music button.
   */
  music: { src: "", title: "Our song" },

  /** Developer attribution shown in the footer */
  credits: {
    developer: "Dhruvil Prajapati",
    phone: "9099270401",
    email: "prajapatidhruvil.a@gmail.com",
  },
};

export type WeddingConfig = typeof wedding;
