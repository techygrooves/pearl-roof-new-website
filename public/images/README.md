# Images

Drop the site's real image assets here. Filenames are referenced from the
components and data files, so use these exact names (or update the references).

## Required / recommended

| File | Used for | Notes |
|------|----------|-------|
| `pearl-roofing-logo.svg` | Header / footer logo | Replace the built-in SVG lockup in `src/components/Logo.astro` if you have brand art. |
| `pearl-roofing-og.jpg` | Social share image (Open Graph) | 1200×630px. Shown when the site is shared on Facebook, LinkedIn, iMessage, etc. |
| `pearl-roofing-logo.png` | Logo for structured data | Square, ≥112×112px, on a solid background. |
| `apple-touch-icon.png` | iOS home-screen icon | 180×180px. |
| `hero.jpg` (optional) | Homepage hero background | Authentic South Florida roofing photo. Wire it into `.hero__bg` in `src/pages/index.astro`. |

## Project photos → `/public/images/projects/`

Add authentic project photos here (WebP preferred for performance), then list
each project in `src/data/projects.ts`. For before/after sliders, supply both a
`beforeImage` and `afterImage`.

## Guidelines

- **Use authentic Pearl Roofing photography** — avoid generic stock imagery.
- Prefer **WebP or AVIF**; keep files reasonably sized (large photos hurt
  mobile performance and Lighthouse scores).
- Always add descriptive, accurate **alt text** (set in `projects.ts` / components).
- Decorative-only images should use empty `alt=""`.
