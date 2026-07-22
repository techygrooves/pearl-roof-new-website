# Pearl Roofing — Website

A premium, modern, fast website for **Pearl Roofing**, a licensed South Florida
roofing contractor. Built as a static [Astro](https://astro.build) site: custom
design, all 51 canonical URLs preserved, one editable business-config file, and
strong SEO/structured data.

> 📋 **Read [`AUDIT-REPORT.md`](./AUDIT-REPORT.md) first** — it lists the bugs
> fixed, the redirect plan, and the handful of business facts that still need
> **owner confirmation** before launch (phone number, hours, reviews, form
> destination, analytics).

---

## 1. Design direction

A refined **South Florida architectural** aesthetic — premium, trustworthy and
approachable, not a generic contractor template.

- **Palette:** deep charcoal-navy + pearl white + warm off-white, with a single
  restrained **bronze** accent (no construction orange, no glow effects).
- **Type:** *Fraunces* (editorial display serif) for headings + *Inter* for body
  — both self-hosted, so there are no external font requests.
- **Motion:** subtle hero/scroll reveals, card hover elevation, animated stat
  counters, a before/after slider and smooth accordions — all disabled under
  `prefers-reduced-motion`.
- **Mobile-first:** persistent Call / Free-Estimate bar, drawer navigation, and
  layouts designed for mobile rather than squeezed from desktop.

---

## 2. Run it locally

```bash
npm install
npm run dev      # local dev server (http://localhost:4321)
npm run build    # production build → ./dist
npm run preview  # preview the production build
```

Requires Node 18+ (built and tested on Node 22).

---

## 3. How to edit content (no framework knowledge needed)

Almost everything lives in plain data files under **`src/data/`**:

| To change… | Edit |
|------------|------|
| **Phone, email, address, license, hours, social links, review rating** | `src/data/site.ts` — the single source of truth for the whole site |
| A **service** page (copy, FAQs, warning signs) | `src/data/services.ts` |
| A **city / service-area** page | `src/data/serviceAreas.ts` |
| A **roofing-type** page | `src/data/roofingTypes.ts` |
| **Global FAQs** | `src/data/faqs.ts` |
| **Reviews** (add genuine ones) | `src/data/reviews.ts` |
| **Gallery projects** (add photos) | `src/data/projects.ts` |
| **Menus / footer links** | `src/data/nav.ts` |

⚠️ **Do not change a page's `slug`** — slugs are the canonical URLs and must stay
identical to preserve SEO. To change what a URL *says*, edit its `title`, `h1`
and body fields, not the slug.

**Images:** drop real assets into `public/images/` — see
`public/images/README.md` for the exact filenames (logo, OG image, hero, project
photos).

**Global business info:** change it once in `src/data/site.ts` and it updates the
header, footer, every CTA button, `tel:` links and all structured data.

---

## 4. Forms & tracking (action required before launch)

- The quote form and hero form are wired for **Netlify Forms** out of the box
  (no server code, no credentials in the client). On Netlify, submissions appear
  in the dashboard and can be emailed to the business.
- **To use a different backend** (Formspree, a serverless function, the existing
  form endpoint), change the `action` in `src/components/QuoteForm.astro` (and
  the hero form in `src/pages/index.astro`). **Never commit API keys.**
- **Analytics:** wire the `trackEvent` stub in `src/layouts/BaseLayout.astro` to
  GA4 / Google Ads / GTM. It already captures phone clicks, quote clicks, form
  start/complete, financing and emergency clicks.

---

## 5. Deploy

Any static host works. The build output is `./dist`.

**Netlify (recommended — form handling included):**
1. Connect this repo. Build command `npm run build`, publish dir `dist`
   (already set in `netlify.toml`).
2. Redirects (`public/_redirects`) and security headers apply automatically.
3. Enable form notifications to the business inbox (Netlify → Forms).

**Vercel / Cloudflare Pages:** build `npm run build`, output `dist`. Recreate the
redirects from `public/_redirects` in `vercel.json` / the platform's redirect UI,
and choose an alternative form backend.

**Going live on pearlroof.com:** point DNS to the new host once launch content
(phone, reviews, photos) is confirmed. Keep the 301s in `_redirects` live so
existing rankings and inbound links carry over.

---

## 6. Project structure

```
src/
  data/          # ← edit content here (single sources of truth)
  components/     # reusable UI (header, footer, cards, forms, gallery, …)
  layouts/BaseLayout.astro   # SEO head, structured data, header/footer, tracking
  lib/schema.ts   # JSON-LD builders
  pages/          # routes (file-based); [slug].astro files generate templated pages
  styles/global.css          # design system (tokens, type, buttons, forms, motion)
public/
  _redirects, robots.txt, favicon.svg, images/
netlify.toml      # build + headers + caching
```

---

## 7. Full page checklist (all 51 canonical pages)

**Main (9)**
- [x] `/`
- [x] `/free-roofing-quote/`
- [x] `/about/`
- [x] `/gallery/`
- [x] `/faqs/`
- [x] `/testimonials/`
- [x] `/financing/`
- [x] `/contact/`
- [x] `/press-release-pearl-roofing-expands-…-long-term-protection/`

**Services (14)**
- [x] `/services/`
- [x] `/services/residential-roofing/`
- [x] `/services/commercial-roofing/`
- [x] `/services/roof-repair/`
- [x] `/services/roof-replacement/`
- [x] `/services/roof-leak-repair/`
- [x] `/services/emergency-roofing-services/`
- [x] `/services/roof-coating/`
- [x] `/services/waterproofing/`
- [x] `/services/roof-inspections/`
- [x] `/services/storm-damage-roofing/`
- [x] `/services/flat-roofing/`
- [x] `/services/tile-roofing/`
- [x] `/services/shingle-roofing/`

**Roofing types (5)**
- [x] `/roofing-types/`
- [x] `/roofing-types/shingle-roofs/`
- [x] `/roofing-types/tile-roofs/`
- [x] `/roofing-types/metal-roofs/`
- [x] `/roofing-types/flat-roofs/`

**Service areas (23)**
- [x] `/service-areas/`
- [x] `/aventura-roofing-contractor/` *(top-level URL preserved)*
- [x] `/service-areas/cooper-city-roofing-contractor/`
- [x] `/service-areas/coral-gables-roofing-contractor/`
- [x] `/service-areas/coral-springs-roofing-contractor/`
- [x] `/service-areas/davie-roofing-contractor/`
- [x] `/service-areas/fort-lauderdale-roofing-contractor/`
- [x] `/service-areas/hallandale-beach-roofing-contractor/`
- [x] `/service-areas/hialeah-roofing-contractor/`
- [x] `/service-areas/hollywood-roofing-contractor/`
- [x] `/service-areas/kendall-roofing-contractor/`
- [x] `/service-areas/lauderhill-roofing-contractor/`
- [x] `/service-areas/margate-roofing-contractor/`
- [x] `/service-areas/miami-roofing-contractor/`
- [x] `/service-areas/miami-beach-roofing-contractor/`
- [x] `/service-areas/miramar-roofing-contractor/`
- [x] `/service-areas/north-miami-roofing-contractor/`
- [x] `/service-areas/pembroke-pines-roofing-contractor/`
- [x] `/service-areas/plantation-roofing-contractor/`
- [x] `/service-areas/southwest-ranches-roofing-contractor/`
- [x] `/service-areas/sunrise-roofing-contractor/`
- [x] `/service-areas/tamarac-roofing-contractor/`
- [x] `/service-areas/weston-roofing-contractor/`

Plus a styled `/404` and `/sitemap.xml`.
