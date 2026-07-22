/**
 * ────────────────────────────────────────────────────────────────────────────
 *  CUSTOMER REVIEWS
 * ────────────────────────────────────────────────────────────────────────────
 *  This array is intentionally EMPTY.
 *
 *  Per the project brief and Google's structured-data policies, we do NOT
 *  publish placeholder, invented or unattributed reviews. The live pearlroof.com
 *  site could not be crawled from the build environment, so the genuine reviews
 *  from the existing /testimonials/ page were not available to import.
 *
 *  ▶ TO ADD REAL REVIEWS:
 *    Paste each genuine, attributable review below using the shape shown in the
 *    example. Only add reviews the business actually received. Once real reviews
 *    with a verifiable public profile (e.g. Google Business Profile) are in place
 *    AND the rating/count are set in src/data/site.ts, the AggregateRating
 *    structured data can be safely enabled (see src/lib/schema.ts).
 *
 *  Example entry (do not publish as-is — replace with a real review):
 *    {
 *      author: 'Jane D.',
 *      location: 'Fort Lauderdale, FL',
 *      rating: 5,
 *      date: '2025-03-14',
 *      body: 'Pearl Roofing replaced our tile roof and the crew was...',
 *      source: 'Google',
 *      service: 'roof-replacement', // optional: link to a service slug
 *    }
 * ────────────────────────────────────────────────────────────────────────────
 */

export interface Review {
  author: string;
  location?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date?: string;
  body: string;
  source?: string;
  /** Optional service slug to surface this review on a relevant service page. */
  service?: string;
}

export const reviews: Review[] = [
  // ⚠️ Add genuine, attributed reviews here. See instructions above.
];

/** Reviews relevant to a specific service slug (falls back to all reviews). */
export function reviewsForService(slug: string): Review[] {
  const matched = reviews.filter((r) => r.service === slug);
  return matched.length > 0 ? matched : reviews;
}
