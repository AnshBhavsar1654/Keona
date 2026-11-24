/**
 * ---------------------------------------------------------------------------
 * Keona Beauty Salon — single source of truth for all business content.
 * ---------------------------------------------------------------------------
 * Presentation components never hard-code business facts; they read from here.
 * To update the site, edit this file only.
 *
 * SOURCES
 *   instagram-bio      — https://www.instagram.com/keona_beautysalon/ (bio)
 *   instagram-caption  — the salon's own post captions
 *   google-maps        — the salon's Google Business Profile
 *                        (https://maps.app.goo.gl/QYXD49trAVN1fNag6)
 *   owner-brief        — the project brief supplied by the salon
 *   google-review      — the salon's Google reviews (screenshots, 9 Nov 2026):
 *                        treatments clients say they had at the studio
 *   price-list         — the salon's final price list (PDF, 17 Nov 2026).
 *                        Service names only: by the owner's choice,
 *                        prices are given on enquiry, never published.
 *
 * Anything listed in `needsConfirmation` at the bottom is a known gap or
 * discrepancy. Confirm it with the owner before launch. Nothing here is
 * invented: no prices, reviews, qualifications or claims are made up.
 */

export type Source =
  | "instagram-bio"
  | "instagram-caption"
  | "google-maps"
  | "owner-brief"
  | "google-review"
  | "price-list";

/** Google Business Profile place ID, read from the salon's Maps listing. */
const placeId = "ChIJD6raIDwrXDkRjaFa4Kxbe0E";

export const business = {
  name: "Keona Beauty Salon",
  /** Plain-text form of the brand name — used in metadata and alt text. */
  wordmark: "Keona",
  wordmarkSuffix: "Beauty Salon",

  /**
   * Logo assets, derived from the salon's own artwork by
   * `scripts/build-logo.mjs` (source: public/images/logo.jpg). The `*Light`
   * variants are reversed for the dark footer.
   */
  logo: {
    /** Full lockup: emblem · "Keona" · "Skin · Hair · Nails · Bridal". */
    full: { src: "/images/logo.png", width: 801, height: 630 },
    fullLight: { src: "/images/logo-light.png", width: 801, height: 630 },
    /** Emblem + wordmark, without the descriptor line, for the masthead. */
    horizontal: { src: "/images/logo-horizontal.png", width: 1029, height: 250 },
    horizontalLight: { src: "/images/logo-horizontal-light.png", width: 1029, height: 250 },
    /** The round emblem on its own. */
    mark: { src: "/images/logo-mark.png", width: 356, height: 356 },
    /** Announced once per page for the brand. */
    alt: "Keona Beauty Salon — Skin · Hair · Nails · Bridal",
  },

  /** Verbatim from the Instagram bio. */
  tagline: "Luxury Beauty. Effortless Confidence.",

  /**
   * The people behind the studio. From a Google review (9 Nov 2026):
   * "Run by the incredibly talented Komal and Kosha". Confirm spelling.
   */
  owners: ["Komal", "Kosha"] as const,

  /** Verbatim from the salon's own marketing captions. */
  promise: "Your Beauty, Our Passion.",

  /** Instagram bio: "Hair • Skin • Nails • Bridal". */
  specialities: ["Hair", "Skin", "Nails", "Bridal"] as const,

  /** One-line description used in the hero and metadata. */
  shortDescription:
    "A hair, skin, nails and bridal studio in Randesan, Gandhinagar, with an eye for the detail that makes a finish feel luxurious.",

  address: {
    /** As written in the salon's own Instagram caption. */
    line1: "Shop No. 2 & 3, Ayunum Greens",
    line2: "Near City Pulse Theatre, Beside Raysan Petrol Pump",
    line3: "SMVS Road, Randesan",
    city: "Gandhinagar",
    region: "Gujarat",
    /** From the Google Business Profile. */
    postcode: "382426",
    country: "India",
    countryCode: "IN",
  },

  geo: { lat: 23.1701249, lng: 72.6400157 },

  /** Instagram bio: "Appointments & enquiries 9274829140 | 8780458738". */
  phones: [
    { label: "+91 92748 29140", tel: "+919274829140" },
    { label: "+91 87804 58738", tel: "+918780458738" },
  ],

  email: null as string | null, // Not published.

  instagram: {
    handle: "@keona_beautysalon",
    url: "https://www.instagram.com/keona_beautysalon/",
  },

  maps: {
    shareUrl: "https://maps.app.goo.gl/QYXD49trAVN1fNag6",
    placeUrl: `https://www.google.com/maps/place/?q=place_id:${placeId}`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=Keona+Beauty+Salon+Gandhinagar&destination_place_id=${placeId}`,
    reviewsUrl: `https://search.google.com/local/reviews?placeid=${placeId}`,
    /** Keyless Google Maps embed, searching the listing's name at its coordinates. */
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m12!1m8!1m3!1d7336!2d72.6400157!3d23.1701249!3m2!1i1024!2i768!4f13.1!2m1!1sKeona+beauty+salon,+Ayunam+Greens,+Gandhinagar!6i16",
  },

  /**
   * Opening hours from the Google Business Profile (checked 16 Oct 2026):
   * open every day, 10:30 am – 7 pm. 24-hour times feed the structured data.
   */
  hours: {
    summary: "Open daily, 10:30 am to 7 pm",
    days: [
      { days: "Monday to Sunday", time: "10:30 am to 7:00 pm" },
    ],
    schema: [
      {
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "10:30",
        closes: "19:00",
      },
    ],
    note: "Hours can change on festivals, so a quick call before visiting never hurts.",
  },
} as const;

/**
 * Booking. The salon's verified booking channels are a phone call and an
 * Instagram DM (its bio reads "Appointments & enquiries" against the two
 * numbers). No separate booking system exists, so we do not pretend one does.
 */
export const booking = {
  primaryLabel: "Book an appointment",
  phone: business.phones[0],
  /**
   * WhatsApp click-to-chat is hidden until the owner confirms which number is
   * on WhatsApp. Set this to the digits-only international number, e.g.
   * "919274829140", and the Visit section + mobile bar show a WhatsApp link.
   */
  whatsapp: null as string | null,
};

/** A walk-through video supplied by the studio, stored in /public/videos. */
export const salonTour = {
  label: "Inside Keona",
  title: "Take a walk through the studio.",
  description:
    "A little look around the calm, considered space where every appointment begins.",
  videoSrc: "/videos/keona-salon-tour.mp4",
} as const;

export function whatsappUrl(number: string): string {
  const text = encodeURIComponent(`Hi ${business.name}, I'd like to book an appointment.`);
  return `https://wa.me/${number}?text=${text}`;
}

/**
 * A group of treatments on the salon's menu, e.g. "Hair spa". `items` are the
 * treatment names as the price list gives them (lightly re-cased).
 */
export interface MenuGroup {
  id: string;
  name: string;
  /** Optional one-liner, e.g. "Threading, classic or Brazilian wax". */
  note?: string;
  items: string[];
  source: Source;
}

export interface ServiceCategory {
  id: string;
  name: string;
  /** Short line for the category header. */
  blurb: string;
  /** Lucide icon name resolved in the component. */
  icon: "sparkles" | "scissors" | "droplet" | "gem";
  groups: MenuGroup[];
}

/**
 * The full menu, transcribed from the salon's final price list ("Keona_Final
 * Price List.pdf", supplied 17 Nov 2026). The owner asked for services only:
 * prices are given on enquiry, so none are published on the site. Bridal comes
 * from the Instagram bio and client reviews; it is not on the price list.
 */
export const serviceCategories: ServiceCategory[] = [
  {
    id: "hair",
    name: "Hair",
    blurb: "Cuts, colour, styling, spa and treatments, tailored to your face and texture.",
    icon: "scissors",
    groups: [
      {
        id: "hair-cut",
        name: "Hair cuts",
        items: ["Cut and bangs", "Hair trim", "Basic cut", "Advanced cut", "Cut + wash + style"],
        source: "price-list",
      },
      {
        id: "wash-style",
        name: "Wash and style",
        items: [
          "Shampoo",
          "Conditioning",
          "Shampoo + condition",
          "Blow dry",
          "Ironing",
          "Curling",
          "Head massage",
          "Head massage + wash + blow dry",
        ],
        source: "price-list",
      },
      {
        id: "hair-spa",
        name: "Hair spa",
        items: [
          "Regular",
          "Deep nourishing",
          "Scalp detox",
          "Anti hair-fall",
          "Anti dandruff",
          "Absolute Molecular Repair / Vitamino Colour Spectrum",
        ],
        source: "price-list",
      },
      {
        id: "colour",
        name: "Colour closet",
        items: ["Root touch-up, half or full", "Global colour", "INOA"],
        source: "price-list",
      },
      {
        id: "highlights",
        name: "Highlights",
        items: ["Face framing", "Partial", "Full", "Balayage", "Ombre", "Fashion colour", "Colour correction"],
        source: "price-list",
      },
      {
        id: "chemical",
        name: "Chemical treatments",
        items: ["Straightening", "Smoothening", "Re-bonding", "Botoliss Botox", "Protein treatment", "Nanoplatia"],
        source: "price-list",
      },
    ],
  },
  {
    id: "skin",
    name: "Skin",
    blurb: "Clean ups, facials, threading and waxing, with skin friendly products.",
    icon: "droplet",
    groups: [
      {
        id: "clean-up",
        name: "Clean up",
        items: ["Classic Essential Glow", "Pore Detox", "Vitamin C Infusion", "Keona Signature", "Express Clean Up"],
        source: "price-list",
      },
      {
        id: "facial",
        name: "Facials",
        items: ["Classic", "Age Lift", "Hydra, without machine", "Hydra, with machine", "Korean", "Pure White", "Kan Kepeki"],
        source: "price-list",
      },
      {
        id: "o3",
        name: "O3+ facials",
        items: ["Age Lock", "Whitening", "Sea Weed"],
        source: "price-list",
      },
      {
        id: "grooming",
        name: "Threading and face wax",
        note: "Threading, classic wax or Brazilian wax",
        items: ["Eyebrow", "Upper lip", "Forehead", "Chin", "Lower lip", "Middle eyebrow", "Side locks", "Full face"],
        source: "price-list",
      },
      {
        id: "waxing",
        name: "Body waxing",
        note: "Classic wax or Rica / roll on",
        items: [
          "Half arms",
          "Full arms",
          "Underarms",
          "Half legs",
          "Full legs",
          "Full legs + full arms + underarms",
          "Full body",
        ],
        source: "price-list",
      },
    ],
  },
  {
    id: "nails",
    name: "Nails",
    blurb: "Manicures, pedicures, gel, extensions and nail art, finished with a clean, even shape.",
    icon: "gem",
    groups: [
      {
        id: "mani-pedi",
        name: "Manicure and pedicure",
        items: ["Essential", "Radiance", "Hydration", "Choco Luxe", "Cream Dream", "Foot spa"],
        source: "price-list",
      },
      {
        id: "mini-nail",
        name: "Mini nail services",
        items: [
          "Russian manicure",
          "Cut, file, shape, polish",
          "Polish application",
          "French polish",
          "Hand massage",
          "Leg massage",
        ],
        source: "price-list",
      },
      {
        id: "gel-polish",
        name: "Gel polish",
        items: ["Gel polish", "Gel polish + basic glitter finger / line art", "Builder / Lexan gel overlay"],
        source: "price-list",
      },
      {
        id: "extensions",
        name: "Extensions",
        items: [
          "Soft gel extension (Gel-X)",
          "Temporary extension",
          "Builder gel extension",
          "Lexan gel extension",
          "Poly gel extension",
        ],
        source: "price-list",
      },
      {
        id: "art",
        name: "Nail art add-ons",
        items: [
          "Full nail glitter or basic line / dotting art",
          "French tips",
          "Magnetic / cat eye polish",
          "Chrome-based art",
          "Stone work",
          "Charms",
        ],
        source: "price-list",
      },
      {
        id: "infills",
        name: "Infills",
        items: ["Soft gel re-balance with builder gel", "Builder gel refill", "Lexan gel refill", "Poly gel refill"],
        source: "price-list",
      },
      {
        id: "removals",
        name: "Removals",
        items: ["Gel polish removal", "Extension removal"],
        source: "price-list",
      },
    ],
  },
  {
    id: "bridal",
    name: "Bridal",
    blurb: "Bridal packages and makeup for the wedding day, planned with you ahead of time.",
    icon: "sparkles",
    groups: [
      {
        id: "bridal",
        name: "Bridal",
        note: "Call to talk through your day and what you would like.",
        items: ["Bridal packages", "Makeup"],
        source: "instagram-bio",
      },
    ],
  },
];

/** Keona's own combos, from the final price list (prices on enquiry). */
export const combos = [
  { name: "Combo 1", includes: "Clean up + classic or Rica wax trio", extra: "Free eyebrow" },
  { name: "Combo 2", includes: "Classic facial + classic or Rica wax trio", extra: "Free eyebrow" },
  { name: "Combo 3", includes: "Hair treatment + basic gel nails", extra: "Free eyebrow" },
];

export const servicesMeta = {
  /** Shown wherever a price would otherwise appear. */
  priceLabel: "Prices on request",
  note:
    "Every treatment is quoted for you, as rates depend on hair length, nail length and skin type. Call or message the studio for a price and a time that suits you.",
  /** Shown beside the full menu. */
  menuNote:
    "Prices are shared on enquiry, since they depend on hair length, nail length, skin type and the products used. Call or message and the studio will quote for you.",
};

export type GalleryCategory = "Nails" | "Hair" | "Skin" | "Bridal";

export interface GalleryItem {
  /** File in /public/images. Swap for the salon's own photograph. */
  src: string;
  alt: string;
  category: GalleryCategory;
}

/**
 * Gallery. These are openly-licensed PLACEHOLDERS (see IMAGE_CREDITS.md), so
 * alt text describes what is in the photo and never claims it is Keona's
 * work. Replace each with the salon's own photograph and update its alt text.
 *
 * No photograph appears twice on the page: `hero-nails.webp` is the hero
 * frame and `work-nails-2.jpg` is the one beside the About copy, so neither
 * is repeated here.
 */
export const galleryItems: GalleryItem[] = [
  { src: "/images/work-nails-1.webp", alt: "A gloved nail technician shaping an extension on a nail form", category: "Nails" },
  { src: "/images/work-hair.webp", alt: "A stylist pinning a curled bridal updo, in black and white", category: "Bridal" },
  { src: "/images/work-makeup.jpg", alt: "A makeup brush resting on a palette of blush and rose shades", category: "Bridal" },
  { src: "/images/work-skin.jpg", alt: "A smiling woman in a towel with a dab of face cream on her cheek", category: "Skin" },
];

/** Set `placeholders: false` once the salon's own photography is in. */
export const galleryMeta = {
  placeholders: true,
  note: "Preview gallery: placeholder photography, to be replaced with the studio's own work.",
};

export interface Review {
  /** The reviewer's words, verbatim. Omitted passages are marked with "…". */
  quote: string;
  /** First name and last initial, as shown on the Google listing. */
  author: string;
  /** What the review is about, taken from the review's own text or tags. */
  service: string;
}

/**
 * Google reviews. Rating and count from the salon's Business Profile
 * (count updated to 26 on 9 Nov 2026). `items` are real 5-star reviews from
 * the listing, supplied as screenshots on 9 Nov 2026 and quoted verbatim
 * (emoji dropped, long reviews trimmed with "…"). Reviewers are shown by
 * first name and last initial only. Update `rating`, `count` and `asOf`
 * periodically.
 */
export const reviews = {
  rating: 4.9,
  count: 26,
  asOf: "November 2026",
  items: [
    {
      quote:
        "I cannot recommend Keona Salon enough! … Every single experience has been top-notch. … The team is warm, professional, and really takes the time to understand what you want.",
      author: "Bharti M.",
      service: "Hair, nails and skin",
    },
    {
      quote:
        "Absolutely loved my nail extensions! The finish was so neat, elegant, and exactly how I wanted them. Amazing service and attention to detail—definitely coming back again!",
      author: "Sadhana T.",
      service: "Nail extensions",
    },
    {
      quote:
        "In times where salons are springing up everywhere, Keona sets a benchmark in exceptional care and service keeping your best interest at heart.",
      author: "Himani D.",
      service: "Salon experience",
    },
    {
      quote:
        "I liked the services, got rica wax and haircut, waxing was done very carefully and she took her time and not rushed anything.",
      author: "Nidhi N.",
      service: "Waxing and haircut",
    },
    {
      quote:
        "It was a very standardised experience after a long time in a salon for me, the products they use are very skin friendly.",
      author: "Kashish S.",
      service: "Bridal, makeup and facials",
    },
    {
      quote:
        "Beautiful ambience, friendly and well trained staff and relaxing and cosy atmosphere. Will definitely visit again and recommend to others.",
      author: "Madhavi J.",
      service: "Hair care",
    },
  ] satisfies Review[],
  url: business.maps.reviewsUrl,
};

/**
 * How booking works. Every step restates a verified fact above: the booking
 * channels (Instagram bio), the "find a time that suits you" line from
 * `servicesMeta`, and the address and hours from the Business Profile.
 */
export const bookingSteps = [
  {
    title: "Call or message",
    body: `Ring ${business.phones[0].label} or send a DM to ${business.instagram.handle}.`,
  },
  {
    title: "Pick your treatment and time",
    body: "Tell the studio what you would like and find a slot that suits you. Ask for a price while you are at it.",
  },
  {
    title: "Visit the studio",
    body: `Come to ${business.address.line1}, ${business.address.line3}. Open every day, 10:30 am to 7 pm.`,
  },
];

/**
 * Frequently asked questions. Answers only restate facts already in this
 * file, so they stay correct when the facts above are updated. Also emitted
 * as FAQPage structured data (see lib/structured-data.ts).
 */
export const faqs: { question: string; answer: string }[] = [
  {
    question: "How do I book an appointment?",
    answer: `Call ${business.phones[0].label} or ${business.phones[1].label}, or message ${business.instagram.handle} on Instagram. There is no online booking form, so a call or a DM is the quickest way in.`,
  },
  {
    question: "What are your opening hours?",
    answer: `${business.hours.summary}. ${business.hours.note}`,
  },
  {
    question: "Where is the studio?",
    answer: `${business.address.line1}, ${business.address.line2}, ${business.address.line3}, ${business.address.city} ${business.address.postcode}.`,
  },
  {
    question: "How much do treatments cost?",
    answer: `Prices are given on enquiry, because they depend on hair length, nail length, skin type and the products used. Call ${business.phones[0].label} or message ${business.instagram.handle} and the studio will quote for your treatment.`,
  },
  {
    question: "Which treatments do you offer?",
    answer: `${serviceCategories
      .map((category) => `${category.name}: ${category.groups.map((group) => group.name.toLowerCase()).join(", ")}`)
      .join(". ")}. The full menu is on this page.`,
  },
  {
    question: "Do you do bridal looks?",
    answer: "Yes, bridal is one of the studio's four specialities. Call ahead to talk through your day and what you would like, so the look can be planned with you in good time.",
  },
  {
    question: "Where can I see more of your work?",
    answer: `The studio posts its latest sets and finishes on Instagram at ${business.instagram.handle}.`,
  },
];

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const site = {
  /**
   * Canonical URL. Set NEXT_PUBLIC_SITE_URL once the domain is decided; on
   * Vercel the production deployment URL is used automatically until then.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  locale: "en_IN",
};

/** Facts still to confirm with the owner before launch (mirrored in README). */
export const needsConfirmation: string[] = [
  "Address wording: the Instagram caption says “Shop No. 2 & 3, Ayunum Greens … SMVS Road, Randesan”; Google lists “Shop-3, Ayunam Greens, near Raysan Road, Kudasan, Gandhinagar 382426”. Pick one and use it everywhere.",
  "Bridal and makeup are not on the final price list (they come from the Instagram bio and client reviews). Confirm they are still offered.",
  "Which phone number (if either) is on WhatsApp.",
  "The studio's own photography to replace the placeholders in /public/images.",
  "A vector (SVG/EPS) version of the logo — the site currently renders the supplied raster artwork (see `business.logo`).",
  "The production domain (NEXT_PUBLIC_SITE_URL).",
  "Owner names: “Komal and Kosha” come from a Google review. Confirm spelling, and anything they want said about themselves.",
  "Whether opening hours change on holidays or festivals.",
];
