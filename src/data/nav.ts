/**
 * NAVIGATION — top-level menu, mega-menu groupings and footer columns.
 * Derived from the service / area / roofing-type data so links never drift.
 *
 * ⚠️ Audit fix: the live site's menu had a duplicated/mis-linked
 * "Residential Roofing / Roof Leak Repair" item and labels that didn't match
 * their destinations. This file is the single, verified source for menu links —
 * every label maps to its correct canonical URL.
 */
import { services } from './services';
import { serviceAreas, areaPath } from './serviceAreas';
import { roofingTypes } from './roofingTypes';

export interface NavLink {
  label: string;
  href: string;
}

export interface MegaColumn {
  heading: string;
  links: NavLink[];
}

/** Top-level primary navigation, in order. */
export const primaryNav: NavLink[] = [
  { label: 'Services', href: '/services/' },
  { label: 'Service Areas', href: '/service-areas/' },
  { label: 'Roofing Types', href: '/roofing-types/' },
  { label: 'Our Work', href: '/gallery/' },
  { label: 'About', href: '/about/' },
  { label: 'FAQs', href: '/faqs/' },
  { label: 'Financing', href: '/financing/' },
  { label: 'Contact', href: '/contact/' },
];

/** Services mega menu, grouped by category for scannability. */
export const servicesMega: MegaColumn[] = [
  {
    heading: 'Repairs & Emergencies',
    links: services
      .filter((s) => ['roof-repair', 'roof-leak-repair', 'emergency-roofing-services', 'storm-damage-roofing'].includes(s.slug))
      .map((s) => ({ label: s.label, href: `/services/${s.slug}/` })),
  },
  {
    heading: 'Replace & Install',
    links: services
      .filter((s) => ['roof-replacement', 'residential-roofing', 'commercial-roofing'].includes(s.slug))
      .map((s) => ({ label: s.label, href: `/services/${s.slug}/` })),
  },
  {
    heading: 'Protect & Assess',
    links: services
      .filter((s) => ['roof-inspections', 'roof-coating', 'waterproofing'].includes(s.slug))
      .map((s) => ({ label: s.label, href: `/services/${s.slug}/` })),
  },
  {
    heading: 'By Roof System',
    links: services
      .filter((s) => ['tile-roofing', 'shingle-roofing', 'flat-roofing'].includes(s.slug))
      .map((s) => ({ label: s.label, href: `/services/${s.slug}/` })),
  },
];

/** Roofing-types mega/simple menu. */
export const roofingTypesMenu: NavLink[] = roofingTypes.map((t) => ({
  label: t.label,
  href: `/roofing-types/${t.slug}/`,
}));

/** Service Areas mega menu, split by county. */
export const areasMega: MegaColumn[] = [
  {
    heading: 'Miami-Dade County',
    links: serviceAreas
      .filter((a) => a.county === 'Miami-Dade County')
      .map((a) => ({ label: a.name, href: areaPath(a) })),
  },
  {
    heading: 'Broward County',
    links: serviceAreas
      .filter((a) => a.county === 'Broward County')
      .map((a) => ({ label: a.name, href: areaPath(a) })),
  },
];

/** Footer link columns. */
export const footerColumns: MegaColumn[] = [
  {
    heading: 'Services',
    links: [
      { label: 'Residential Roofing', href: '/services/residential-roofing/' },
      { label: 'Commercial Roofing', href: '/services/commercial-roofing/' },
      { label: 'Roof Repair', href: '/services/roof-repair/' },
      { label: 'Roof Replacement', href: '/services/roof-replacement/' },
      { label: 'Roof Leak Repair', href: '/services/roof-leak-repair/' },
      { label: 'Emergency Roofing', href: '/services/emergency-roofing-services/' },
      { label: 'All Services', href: '/services/' },
    ],
  },
  {
    heading: 'Roofing Types',
    links: [
      ...roofingTypesMenu,
      { label: 'Compare Roof Types', href: '/roofing-types/' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', href: '/about/' },
      { label: 'Our Work', href: '/gallery/' },
      { label: 'Testimonials', href: '/testimonials/' },
      { label: 'Financing', href: '/financing/' },
      { label: 'FAQs', href: '/faqs/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
];
