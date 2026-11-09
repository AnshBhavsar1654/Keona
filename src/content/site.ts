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
 *
 * Anything listed in `needsConfirmation` at the bottom is a known gap or
 * discrepancy. Confirm it with the owner before launch. Nothing here is
 * invented: no prices, reviews, qualifications or claims are made up.
 */

export type Source = "instagram-bio" | "instagram-caption" | "google-maps" | "owner-brief" | "google-review";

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

export function whatsappUrl(number: string): string {
  const text = encodeURIComponent(`Hi ${business.name}, I'd like to book an appointment.`);
  return `https://wa.me/${number}?text=${text}`;
}

export interface ServiceItem {
  name: string;
  /** Optional one-liner under the name. */
  note?: string;
  /** e.g. "₹1,200" or "From ₹800". Leave undefined until the owner confirms. */
  price?: string;
  /** e.g. "60 min". Leave undefined until the owner confirms. */
  duration?: string;
  source: Source;
}

export interface ServiceCategory {
  id: string;
  name: string;
  /** Short line for the category header. */
  blurb: string;
  /** Lucide icon name resolved in the component. */
  icon: "sparkles" | "scissors" | "droplet" | "gem";
  items: ServiceItem[];
}

/**
 * Only treatments the salon or its clients name are listed. Categories come
 * from the Instagram bio; hair and skin treatments from the salon's captions
 * ("Hair – Hair Cut • Styling • Coloring • Highlights", "Skin – Facial •
 * Clean-Up"); nail extensions and nail art from the owner's brief. Items
 * marked `google-review` are treatments clients say they had in their Google
 * reviews (manicure, pedicure, hair spa, waxing, threading, makeup and so on).
 *
 * Add `price` / `duration` to any item and it appears on the site; items
 * without them show `servicesMeta.priceLabel`.
 */
export const serviceCategories: ServiceCategory[] = [
  {
    id: "nails",
    name: "Nails",
    blurb: "Extensions, nail art and hand and foot care, finished with a clean and even shape.",
    icon: "gem",
    items: [
      { name: "Nail Extensions", note: "Including acrylic", source: "owner-brief" },
      { name: "Nail Art", source: "owner-brief" },
      { name: "Manicure + Pedicure", note: "Basic", price: "₹2,200", source: "google-review" },
    ],
  },
  {
    id: "hair",
    name: "Hair",
    blurb: "Cuts, colour, styling and care, tailored to your face and texture.",
    icon: "scissors",
    items: [
      { name: "Hair Cut", source: "instagram-caption" },
      { name: "Styling", note: "Including blowouts", source: "instagram-caption" },
      { name: "Colouring", price: "From ₹3,250", source: "instagram-caption" },
      { name: "Highlights", price: "From ₹450", source: "instagram-caption" },
      { name: "Chemical Treatments", price: "From ₹3,500", source: "google-review" },
      { name: "Hair Spa", price: "From ₹1,500", source: "google-review" },
      { name: "Shampoo & Conditioning", source: "google-review" },
    ],
  },
  {
    id: "skin",
    name: "Skin",
    blurb: "Facials, clean ups, waxing and brows, with skin friendly products.",
    icon: "droplet",
    items: [
      { name: "Facial", price: "From ₹2,200", source: "instagram-caption" },
      { name: "Clean up", note: "Keona signature", price: "₹2,250", source: "instagram-caption" },
      { name: "Waxing", note: "Full legs, full arms and underarms", price: "From ₹900", source: "google-review" },
      { name: "Eyebrow Threading & Shaping", price: "₹75", source: "google-review" },
    ],
  },
  {
    id: "bridal",
    name: "Bridal",
    blurb: "Bridal packages and makeup for the wedding day, planned with you ahead of time.",
    icon: "sparkles",
    items: [
      {
        name: "Bridal Packages",
        note: "Call to talk through your day and what you would like.",
        source: "instagram-bio",
      },
      { name: "Makeup", source: "google-review" },
    ],
  },
];

export const servicesMeta = {
  /** Shown where an item has no confirmed price. */
  priceLabel: "Price on request",
  note:
    "Starting prices are shown with each treatment, and the full list with packages is below. Call or message the studio to confirm a price and find a time that suits you.",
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

/* ---------------------------------------------------------------------------
 * Prices
 * ---------------------------------------------------------------------------
 * Transcribed from the salon's Diwali offer flyer (supplied 9 Nov 2026) and
 * used as the current price list until the owner sends changes. Amounts are
 * in rupees; package totals were checked against their line items.
 * Abbreviations are kept as the salon writes them (see `pricing.key`).
 */
export interface PriceLine {
  name: string;
  /** Sub-label, e.g. "Half" or "Rica". */
  detail?: string;
  /** Rupees. `null` with `complimentary` for included extras. */
  price: number | null;
  complimentary?: boolean;
  /** Shown as "From ₹…". */
  from?: boolean;
}

export interface PriceGroup {
  id: string;
  name: string;
  /** e.g. "For shoulder length hair". */
  note?: string;
  items: PriceLine[];
  /** Sum of the items, shown struck through when an offer price exists. */
  total?: number;
  offerPrice?: number;
  /** Packages with more than one total (regular vs Rica wax). */
  totals?: { label: string; price: number }[];
  /** Included extras, e.g. "Hand and foot massage". */
  complimentary?: string[];
}

export const pricing = {
  asOf: "November 2026",
  label: "Diwali offer prices",
  note: "Current prices from the studio's Diwali offer. Prices can change, so confirm when you book.",
  key: "FL full legs · FA full arms · UA underarms · UL upper lip · FH forehead",

  /** Bundled packages, each with an offer price. */
  packages: [
    {
      id: "basic",
      name: "Basic package",
      items: [
        { name: "Hair spa", price: 1500 },
        { name: "Classic facial", price: 2200 },
        { name: "Eyebrow", price: 75 },
        { name: "FL + FA + UA", detail: "Classic", price: 900 },
        { name: "Basic manicure + pedicure", price: 2200 },
      ],
      total: 6875,
      offerPrice: 6180,
    },
    {
      id: "shea",
      name: "Shea package",
      items: [
        { name: "Hair spa", price: 3500 },
        { name: "Classic facial", price: 2200 },
        { name: "Eyebrow", price: 75 },
        { name: "FL + FA + UA", detail: "Rica", price: 1400 },
        { name: "Basic manicure + pedicure", price: 2200 },
      ],
      total: 9375,
      offerPrice: 8437,
    },
    {
      id: "clean-up",
      name: "Clean up package",
      items: [
        { name: "Keona signature clean up", price: 2250 },
        { name: "FL + FA + UA", price: 900 },
        { name: "FB + UL + FH", price: 115 },
        { name: "Head massage", price: 400 },
      ],
      total: 3665,
      offerPrice: 3298,
    },
    {
      id: "full-body-massage",
      name: "Full body massage package",
      items: [
        { name: "Full body massage", price: 4000 },
        { name: "Root touch up", detail: "Shoulder length hair", price: 1500 },
        { name: "FL + FA + UA", price: 900 },
        { name: "FB + UL + FH", price: 115 },
      ],
      total: 6515,
      complimentary: ["Head massage"],
    },
    {
      id: "touch-up-facial",
      name: "Touch up and facial package",
      items: [
        { name: "Root touch up", detail: "Half, shoulder length hair", price: 1500 },
        { name: "Root touch up", detail: "Full, shoulder length hair", price: 2200 },
        { name: "Facial", detail: "Age lift, hydration, lite or whitening", price: 3000 },
        { name: "FL + FA + UA", detail: "Regular", price: 900 },
        { name: "FL + FA + UA", detail: "Rica", price: 1400 },
        { name: "Full face threading", detail: "Regular", price: 350 },
        { name: "Full face wax", detail: "Rica", price: 550 },
      ],
      totals: [
        { label: "Total, regular", price: 5750 },
        { label: "Total, Rica wax", price: 7150 },
      ],
      complimentary: ["Hand and foot massage"],
    },
  ] satisfies PriceGroup[],

  /** À la carte hair menus. */
  menus: [
    {
      id: "hair-colour",
      name: "Hair colour",
      items: [
        { name: "Global hair colour", price: 3250, from: true },
        { name: "INOA", price: 4250, from: true },
      ],
    },
    {
      id: "chemical",
      name: "Chemical treatments",
      note: "For shoulder length hair",
      items: [
        { name: "Botox bliss", price: 4200 },
        { name: "Protein", price: 4100 },
        { name: "Straightening", price: 3500 },
        { name: "Smoothing", price: 3500 },
      ],
    },
    {
      id: "highlights",
      name: "Highlights",
      note: "For shoulder length hair",
      items: [
        { name: "Face framing", price: 2100 },
        { name: "Per foil", price: 450 },
        { name: "Balayage", price: 6999 },
        { name: "Ombre", price: 6999 },
        { name: "Fashion colour", price: 9999 },
        { name: "Colour correction", price: 7999 },
      ],
    },
  ] satisfies PriceGroup[],
};

/** "₹6,180" in Indian digit grouping. */
export function formatRupees(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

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
    body: "Tell the studio what you would like and find a slot that suits you. Check the price list below, or just ask.",
  },
  {
    title: "Visit the studio",
    body: `Come to ${business.address.line1}, ${business.address.line3}. Open every day, 10:30 am to 7 pm.`,
  },
];

/** Plain-language price summary for the FAQ, read from `pricing`. */
function priceSummary(): string {
  const cheapest = Math.min(...pricing.packages.map((group) => group.offerPrice ?? group.total ?? Infinity));
  const basic = pricing.packages.find((group) => group.id === "basic");
  const colour = pricing.menus.flatMap((group) => group.items).find((line) => line.name === "Global hair colour");
  return [
    `Packages start at ${formatRupees(cheapest)}.`,
    basic?.offerPrice
      ? `The basic package of hair spa, facial, eyebrow, waxing, manicure and pedicure is ${formatRupees(basic.offerPrice)}.`
      : "",
    colour ? `Global hair colour starts at ${formatRupees(colour.price)}.` : "",
    "The full price list is on this page, and prices can change, so confirm when you book.",
  ]
    .filter(Boolean)
    .join(" ");
}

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
    answer: priceSummary(),
  },
  {
    question: "Which treatments do you offer?",
    answer: `${serviceCategories
      .map((category) => `${category.name}: ${category.items.map((item) => item.name.toLowerCase()).join(", ")}`)
      .join(". ")}.`,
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
  { label: "Prices", href: "#prices" },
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
  "Prices come from the Diwali offer flyer (Nov 2026); confirm they still apply, plus prices for items still “Price on request”, treatment durations, and what “FB” means in “FB + UL + FH”.",
  "The full menu: treatments marked `google-review` (manicure, pedicure, hair spa, chemical treatments, waxing, threading, makeup) come from client reviews, not the salon. Confirm each, and add anything missing (e.g. gel polish, lashes).",
  "Which phone number (if either) is on WhatsApp.",
  "The studio's own photography to replace the placeholders in /public/images.",
  "A vector (SVG/EPS) version of the logo — the site currently renders the supplied raster artwork (see `business.logo`).",
  "The production domain (NEXT_PUBLIC_SITE_URL).",
  "Owner names: “Komal and Kosha” come from a Google review. Confirm spelling, and anything they want said about themselves.",
  "Whether opening hours change on holidays or festivals.",
];
