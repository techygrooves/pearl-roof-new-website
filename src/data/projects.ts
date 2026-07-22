/**
 * ────────────────────────────────────────────────────────────────────────────
 *  PROJECT PORTFOLIO — drives the /gallery/ page and homepage "Featured Work".
 * ────────────────────────────────────────────────────────────────────────────
 *  This array is intentionally EMPTY.
 *
 *  Per the brief, we use authentic Pearl Roofing project photography — never
 *  irrelevant stock and never fabricated project details. The live site could
 *  not be crawled from the build environment, so the real gallery images and
 *  project data were not available to import.
 *
 *  ▶ TO ADD REAL PROJECTS:
 *    1. Drop optimized images into /public/images/projects/ (WebP preferred).
 *    2. Add one entry per project below using the shape in the example.
 *    3. `categories` power the gallery filters (residential, commercial,
 *       roof-replacement, roof-repair, tile, shingle, metal, flat, and city).
 *    4. For before/after, supply both `beforeImage` and `afterImage`.
 *
 *  Example (replace with a real project):
 *    {
 *      id: 'coral-gables-tile-reroof',
 *      title: 'Tile Roof Replacement in Coral Gables',
 *      location: 'Coral Gables, FL',
 *      system: 'Concrete tile',
 *      service: 'Roof replacement',
 *      description: 'Full tear-off and tile re-roof on a 1990s home...',
 *      image: '/images/projects/coral-gables-tile.webp',
 *      alt: 'Completed concrete tile roof on a Coral Gables home',
 *      categories: ['residential', 'roof-replacement', 'tile', 'coral-gables'],
 *      beforeImage: '/images/projects/coral-gables-tile-before.webp',
 *      afterImage: '/images/projects/coral-gables-tile-after.webp',
 *    }
 * ────────────────────────────────────────────────────────────────────────────
 */

export type ProjectCategory =
  | 'residential'
  | 'commercial'
  | 'roof-replacement'
  | 'roof-repair'
  | 'tile'
  | 'shingle'
  | 'metal'
  | 'flat'
  | string; // city slugs allowed

export interface Project {
  id: string;
  title: string;
  location: string;
  system: string;
  service: string;
  description: string;
  image: string;
  alt: string;
  categories: ProjectCategory[];
  beforeImage?: string;
  afterImage?: string;
}

export const projects: Project[] = [
  // ⚠️ Add genuine projects with authentic photography here.
];

/** The filter facets shown on the gallery, in display order. */
export const galleryFilters: { key: string; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'residential', label: 'Residential' },
  { key: 'commercial', label: 'Commercial' },
  { key: 'roof-replacement', label: 'Roof Replacement' },
  { key: 'roof-repair', label: 'Roof Repair' },
  { key: 'tile', label: 'Tile' },
  { key: 'shingle', label: 'Shingle' },
  { key: 'metal', label: 'Metal' },
  { key: 'flat', label: 'Flat Roofing' },
];
