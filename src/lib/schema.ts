/**
 * Structured data (schema.org / JSON-LD) builders.
 * All business facts come from src/data/site.ts (single source of truth).
 *
 * ⚠️ AggregateRating and opening hours are only emitted when verified values
 * exist. We never publish unsupported ratings — see AUDIT-REPORT.md.
 */
import { site, formattedAddress, hasVerifiedReviews } from '../data/site';

const BASE = site.domain;

/** The core business entity, referenced by @id across the site. */
export function localBusinessSchema() {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'RoofingContractor',
    '@id': `${BASE}/#business`,
    name: site.name,
    legalName: site.legalName,
    description: site.shortDescription,
    url: BASE,
    telephone: site.phoneHref,
    email: site.email,
    image: `${BASE}/images/pearl-roofing-og.jpg`,
    logo: `${BASE}/images/pearl-roofing-logo.png`,
    priceRange: '$$',
    areaServed: `${site.serviceArea}, Florida`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'license',
      recognizedBy: { '@type': 'Organization', name: site.license.authority },
      identifier: site.license.number,
    },
  };

  const social = Object.values(site.social).filter(Boolean);
  if (social.length) data.sameAs = social;

  // Only include ratings when genuinely verified.
  if (hasVerifiedReviews) {
    data.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: site.reviews.rating,
      reviewCount: site.reviews.count,
    };
  }

  return data;
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE}/#organization`,
    name: site.legalName,
    url: BASE,
    logo: `${BASE}/images/pearl-roofing-logo.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: site.phoneHref,
      contactType: 'customer service',
      areaServed: 'US-FL',
      availableLanguage: ['English', 'Spanish'],
    },
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  url: string;
  serviceType?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType ?? opts.name,
    url: BASE + opts.url,
    provider: { '@id': `${BASE}/#business` },
    areaServed: { '@type': 'AdministrativeArea', name: `${site.serviceArea}, Florida` },
  };
}

export function breadcrumbSchema(crumbs: { label: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: c.href.startsWith('http') ? c.href : BASE + c.href,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export { formattedAddress };
