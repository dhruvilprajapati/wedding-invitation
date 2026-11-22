/**
 * ─────────────────────────────────────────────────────────────
 *  THE ONLY FILE YOU NEED TO EDIT.
 *  Every name, date, venue and line of copy on the site lives here.
 *  Rasam schedule and venues follow the printed kankotri.
 * ─────────────────────────────────────────────────────────────
 */

export type Venue = {
  /** Short label, e.g. "Shubh Sthal" */
  label: string;
  labelGu: string;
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
  /** Gujarati name as printed in the kankotri */
  traditionalName: string;
  /** ISO 8601 with timezone offset, e.g. "2027-02-02T11:00:00+05:30" */
  start: string;
  /** Optional — the kankotri lists start times only. Calendar entries default to 2 hours. */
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
    label: "Shubh Sthal",
    labelGu: "શુભ સ્થળ",
    name: "Swaminarayan Park",
    address: "D-44, Swaminarayan Park Vibhag-1, Karnavati Chowkdi, Vastral, Ahmedabad",
    ...maps("Swaminarayan Park Vibhag 1, Karnavati Chowkdi, Vastral, Ahmedabad"),
  },
  wedding: {
    label: "Shubh Lagna Sthal",
    labelGu: "શુભ લગ્ન સ્થળ",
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
    groom: { first: "Dhruvil", full: "Dhruvil", gu: "ચિ. ધ્રુવિલ" },
    bride: { first: "Lakisha", full: "Lakisha", gu: "ચિ. લકીશા" },
    monogram: "D & L",
    hashtag: "#DhruvilWedsLakisha",
  },

  /** The main ceremony moment (Hast Melap) — drives the countdown and hero date */
  date: {
    iso: "2027-02-02T11:00:00+05:30",
    display: "Tuesday, 2nd February 2027",
    short: "02 · 02 · 2027",
    city: "Ahmedabad",
  },

  timeZone: "Asia/Kolkata",

  hero: {
    blessings: ["॥ શ્રી ગણેશાય નમઃ ॥", "॥ શ્રી ચામુંડા માતાય નમઃ ॥"],
    invitationLine: "request the honour of your presence at the wedding of",
    tagline:
      "A Garba Queen, a boy who asks “what should we eat?” for 45 minutes, and a forever that begins with you there.",
  },

  envelope: {
    eyebrow: "You are cordially invited",
    defaultGuest: "Our Dearest Family & Friends",
    cta: "Break the seal",
  },

  story: {
    eyebrow: "Our Story",
    title: "Better Together",
    intro:
      "Every love story is beautiful — ours just happens to include a lot of dandiya, Manchurian and ice cream.",
    chapters: [
      {
        date: "The Beginning",
        title: "Two strangers, one conversation",
        body: "It started like most good things do — unexpectedly. One conversation turned into a hundred, and somewhere along the way, it stopped feeling like talking and started feeling like home.",
        icon: "✨",
      },
      {
        date: "27 September 2025",
        title: "Officially, us",
        body: "The day we decided we were better together. Neither of us knew it yet, but this was the first page of the rest of our lives.",
        icon: "💞",
      },
      {
        date: "Every Navratri",
        title: "The Garba Queen",
        body: "Some people dance to music. She waits all year for Garba season. Watching her twirl through nine nights of dandiya is still his favourite view in the world.",
        icon: "💃🏻",
      },
      {
        date: "Countless Dates",
        title: "Manchurian & ice cream",
        body: "Our relationship has survived many things — mostly forty-five-minute debates about where to eat. The answer is always Manchurian. Followed by ice cream. Non-negotiable.",
        icon: "🍜",
      },
      {
        date: "27 September 2026",
        title: "One year, one question",
        body: "On our first anniversary, a little gift box held a big surprise: a date. Save the date, Lakisha — the day I get to marry my best friend.",
        icon: "🎁",
      },
      {
        date: "2 February 2027",
        title: "Forever begins",
        body: "And now, the next chapter. We would love nothing more than for you to be there when it begins.",
        icon: "💍",
      },
    ],
  },

  venues,

  events: {
    eyebrow: "Mangalik Prasango",
    eyebrowGu: "માંગલિક પ્રસંગો",
    title: "Join us for every rasam",
    intro: "Three auspicious days of rituals, music and blessings. Come for one, stay for all.",
    /** Vikram Samvat tithi for each day, keyed by local date (YYYY-MM-DD) */
    tithis: {
      "2027-01-31": "સંવત ૨૦૮૩ પોષ વદ નોમ",
      "2027-02-01": "સંવત ૨૦૮૩ પોષ વદ દસમ",
      "2027-02-02": "સંવત ૨૦૮૩ પોષ વદ અગિયારસ",
    } as Record<string, string>,
    list: [
      {
        id: "sagai-vidhi",
        traditionalName: "સગાઈ વિધી",
        name: "Sagai Vidhi",
        start: "2027-01-31T09:00:00+05:30",
        description: "The engagement ceremony, where two families formally come together and the celebrations begin.",
        venueId: "home",
        icon: "💐",
      },
      {
        id: "ganesh-sthapana",
        traditionalName: "ગણેશ સ્થાપના",
        name: "Ganesh Sthapana",
        start: "2027-02-01T07:00:00+05:30",
        description: "We seek Lord Ganesha's blessings so that every ritual ahead is auspicious and free of obstacles.",
        venueId: "home",
        icon: "🪔",
      },
      {
        id: "mandap-muhurat",
        traditionalName: "મંડપ મુહૂર્ત",
        name: "Mandap Muhurat",
        start: "2027-02-01T09:00:00+05:30",
        description: "The mandap is blessed and raised at the auspicious hour, marking the formal start of the wedding rituals.",
        venueId: "home",
        icon: "🛕",
      },
      {
        id: "bhojan-samarambh",
        traditionalName: "ભોજન સમારંભ",
        name: "Bhojan Samarambh",
        start: "2027-02-01T12:00:00+05:30",
        description: "A festive lunch together — because no Gujarati celebration is complete without a feast.",
        venueId: "home",
        icon: "🍽️",
        inviteNote: FAMILY_INVITED,
      },
      {
        id: "haldi-rasam",
        traditionalName: "હલ્દી રસમ",
        name: "Haldi Rasam",
        start: "2027-02-01T15:00:00+05:30",
        description: "Turmeric, laughter and blessings for the groom. Wear something you don't mind turning yellow.",
        venueId: "home",
        icon: "🌼",
      },
      {
        id: "raas-garba",
        traditionalName: "રાસ-ગરબા",
        name: "Raas-Garba",
        start: "2027-02-01T20:00:00+05:30",
        description: "The Garba Queen's favourite night of the year — now with a wedding attached. Bring your dandiya and your best twirl.",
        venueId: "home",
        icon: "💃🏻",
        highlight: true,
      },
      {
        id: "jaan-prasthan",
        traditionalName: "જાન પ્રસ્થાન",
        name: "Jaan Prasthan",
        start: "2027-02-02T06:00:00+05:30",
        description: "The groom's wedding procession sets out for the wedding venue with music, dancing and the whole family.",
        venueId: "home",
        icon: "🥁",
        inviteNote: FAMILY_INVITED,
      },
      {
        id: "hast-melap",
        traditionalName: "હસ્ત મેળાપ",
        name: "Hast Melap",
        start: "2027-02-02T11:00:00+05:30",
        description: "The sacred moment the bride's and groom's hands are joined, followed by the pheras — seven steps, seven promises.",
        venueId: "wedding",
        icon: "💍",
        highlight: true,
      },
    ] satisfies WeddingEvent[] as WeddingEvent[],
  },

  venue: {
    eyebrow: "Getting There",
    title: "Venues",
    intro: "All rasams before the wedding day take place at Shubh Sthal. Hast Melap is at the wedding venue.",
  },

  blessings: {
    gujarati: "આપની ઉપસ્થિતિ અમારું સૌભાગ્ય",
    translation: "Your presence is our good fortune",
    body: "This auspicious occasion would be incomplete without you. Please join us and bless the couple as they begin their new life together.",
    signoff: "With love,",
  },

  /**
   * Optional background music. Drop an mp3 into /public/audio and set the path,
   * e.g. "/audio/our-song.mp3". Leave empty to hide the music button.
   */
  music: { src: "", title: "Our song" },
};

export type WeddingConfig = typeof wedding;
