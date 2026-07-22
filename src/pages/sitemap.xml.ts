import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { services } from '../data/services';
import { roofingTypes } from '../data/roofingTypes';
import { serviceAreas, areaPath } from '../data/serviceAreas';

/**
 * XML sitemap listing only indexable canonical pages. The 404 page and any
 * noindex pages are deliberately excluded.
 */
const BASE = site.domain;

const staticPaths = [
  '/',
  '/free-roofing-quote/',
  '/about/',
  '/gallery/',
  '/faqs/',
  '/testimonials/',
  '/financing/',
  '/contact/',
  '/services/',
  '/roofing-types/',
  '/service-areas/',
  '/press-release-pearl-roofing-expands-south-florida-roofing-services-with-a-strong-focus-on-quality-local-expertise-and-long-term-protection/',
];

export const GET: APIRoute = () => {
  const urls = [
    ...staticPaths,
    ...services.map((s) => `/services/${s.slug}/`),
    ...roofingTypes.map((t) => `/roofing-types/${t.slug}/`),
    ...serviceAreas.map((a) => areaPath(a)),
  ];

  const today = new Date().toISOString().split('T')[0];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${BASE}${u}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${u === '/' ? '1.0' : u.split('/').filter(Boolean).length <= 1 ? '0.8' : '0.7'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`;

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
