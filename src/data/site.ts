/**
 * ────────────────────────────────────────────────────────────────────────────
 *  GLOBAL BUSINESS CONFIGURATION — SINGLE SOURCE OF TRUTH
 * ────────────────────────────────────────────────────────────────────────────
 *  Every phone number, address, licence, CTA and social link on the entire
 *  website is read from THIS file. Edit here once and it updates everywhere:
 *  header, footer, structured data (schema.org), buttons and contact pages.
 *
 *  ⚠️  OWNER VERIFICATION REQUIRED — see AUDIT-REPORT.md
 *  The live site currently shows the phone number two different ways
 *  (954-599-5555 and 954-559-5555). The value below (599-5555) matches the
 *  Better Business Bureau listing, but it has NOT been confirmed by the owner.
 *  Confirm the correct number, then set `phone` once here.
 * ────────────────────────────────────────────────────────────────────────────
 */

export interface BusinessHours {
  /** e.g. "Mon–Fri" */
  days: string;
  /** e.g. "8:00 AM – 6:00 PM" or "Closed" */
  hours: string;
}

export const site = {
  // ── Identity ──────────────────────────────────────────────────────────────
  name: 'Pearl Roofing',
  legalName: 'Pearl Roofing LLC',
  tagline: 'South Florida Roofing Contractor',
  /** Short brand promise used in headers / OG descriptions. */
  shortDescription:
    'Licensed South Florida roofing contractor for residential and commercial roof repair, replacement and inspection.',

  // ── Contact ───────────────────────────────────────────────────────────────
  // ⚠️ VERIFY before launch — see note above and AUDIT-REPORT.md.
  phone: '(954) 599-5555',
  /** Digits-only version used for tel: links. Keep in sync with `phone`. */
  phoneHref: '+19545995555',
  email: 'info@pearlroof.com', // ⚠️ VERIFY — placeholder based on domain; confirm real inbox.

  // ── Address ───────────────────────────────────────────────────────────────
  address: {
    street: '12567 NE 7th Ave',
    city: 'North Miami',
    region: 'FL',
    regionName: 'Florida',
    postalCode: '33161', // ⚠️ VERIFY exact ZIP with owner.
    country: 'US',
  },
  /** Broad market this contractor serves. */
  serviceArea: 'South Florida',
  geo: {
    // Approximate coordinates for North Miami, FL. Refine with the exact office pin.
    latitude: 25.8987,
    longitude: -80.1867,
  },

  // ── Licensing ─────────────────────────────────────────────────────────────
  // Florida Dept. of Business & Professional Regulation (CCC = Certified
  // Roofing Contractor). Verified against BBB listing.
  license: {
    number: 'CCC1334713',
    authority: 'Florida DBPR',
    label: 'FL Licensed Roofing Contractor',
  },
  insured: true,

  // ── Hours ─────────────────────────────────────────────────────────────────
  // ⚠️ VERIFY actual opening hours with owner before publishing schema hours.
  hours: [
    { days: 'Mon–Fri', hours: '8:00 AM – 6:00 PM' },
    { days: 'Saturday', hours: '9:00 AM – 2:00 PM' },
    { days: 'Sunday', hours: 'Closed' },
  ] as BusinessHours[],
  emergencyAvailable: true,

  // ── Reviews ───────────────────────────────────────────────────────────────
  // ⚠️ Do NOT emit AggregateRating structured data until these reflect a real,
  // publicly visible, verifiable review profile. See AUDIT-REPORT.md.
  reviews: {
    rating: null as number | null, // e.g. 4.9 — set only when verified
    count: null as number | null, // e.g. 87 — set only when verified
    profileUrl: '', // e.g. Google Business Profile reviews link
  },

  // ── Social ────────────────────────────────────────────────────────────────
  // Leave a value empty ('') to hide that icon. ⚠️ VERIFY real profile URLs.
  social: {
    facebook: '',
    instagram: '',
    linkedin: '',
    youtube: '',
    googleBusiness: '',
  },

  // ── Conversion destinations ───────────────────────────────────────────────
  /** Primary CTA destination used across the whole site. */
  quoteUrl: '/free-roofing-quote/',
  primaryCtaLabel: 'Get a Free Estimate',
  secondaryCtaLabel: 'Call Pearl Roofing',

  // ── Domain ────────────────────────────────────────────────────────────────
  domain: 'https://pearlroof.com',
} as const;

/** Convenience: single-line formatted address. */
export const formattedAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

/** Convenience: whether we may render review proof (rating + count present). */
export const hasVerifiedReviews =
  site.reviews.rating !== null && site.reviews.count !== null;

export type Site = typeof site;
