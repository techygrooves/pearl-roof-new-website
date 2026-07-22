# Pearl Roofing — Redesign & Audit Report

**Project:** Rebuild of pearlroof.com as a premium, modern static site
**Stack:** [Astro](https://astro.build) static site (no platform migration of the CMS was undertaken beyond producing this new codebase; approved with the client)
**Prepared:** 2026-07

> ⚠️ **Environment note.** The live `pearlroof.com` site actively blocked
> automated access from the build environment (HTTP 403 at the network layer),
> so the existing page HTML, gallery photos and testimonial text **could not be
> crawled or imported**. The audit findings below were confirmed from Google's
> public index and third-party listings (BBB, BuildZoom). Anywhere real content
> could not be retrieved, the new site uses accurate, non-fabricated copy and
> **flags the gap for the owner** rather than inventing details.

---

## 1. Business information — verified vs. NEEDS OWNER CONFIRMATION

All global business data lives in **one file**: `src/data/site.ts`. Edit it once
and every page, button and structured-data block updates.

| Field | Value used | Status |
|-------|-----------|--------|
| Business name | Pearl Roofing / Pearl Roofing LLC | ✅ Verified (BBB) |
| License | **CCC1334713** (FL DBPR, Certified Roofing Contractor) | ✅ Verified (BBB) |
| City / base | North Miami, FL | ✅ Verified (BBB) |
| Street address | 12567 NE 7th Ave | ✅ Verified (BBB) |
| **Phone** | **(954) 599-5555** | ⚠️ **CONFIRM** — see below |
| ZIP code | 33161 | ⚠️ **CONFIRM** exact ZIP |
| Email | info@pearlroof.com | ⚠️ **CONFIRM** — placeholder from domain |
| Opening hours | Mon–Fri 8–6, Sat 9–2, Sun closed | ⚠️ **CONFIRM** — assumed, not verified |
| Social profiles | (none set) | ⚠️ **PROVIDE** real URLs to enable icons |
| Review rating/count | (not published) | ⚠️ **PROVIDE** — see §6 |
| Founding year / "years in business" | (not used) | ⚠️ **PROVIDE** if you want a "Years in Business" stat |

### ⚠️ Phone-number conflict (from the brief)
The live site showed **both** `954-599-5555` and `954-559-5555`. The Better
Business Bureau listing shows **(954) 599-5555**, so that is the value set in
`site.ts` — but **please confirm the correct number before launch.** It is used
in the header, footer, every "Call" button, `tel:` links and structured data;
changing it in `site.ts` (both `phone` and `phoneHref`) updates everything.

---

## 2. Bugs from the brief — FIXED

| # | Reported issue | Status | How it's fixed |
|---|----------------|--------|----------------|
| 1 | Duplicated / mis-linked "Residential Roofing / Roof Leak Repair" nav item | ✅ Fixed | Navigation is generated from one verified source (`src/data/nav.ts`); every label maps to its correct canonical URL. |
| 2 | Homepage "**0 Years**" counter | ✅ Fixed | We do **not** invent a years-in-business figure. The animated stats (`Stats.astro`) use only factual counts (services, cities, counties). A real "Years in Business" stat can be added once the owner confirms a founding year. |
| 3 | Two different phone numbers site-wide | ✅ Fixed | Single source in `site.ts`. Verified: **0** occurrences of `559-5555` in the build; **all** instances use `599-5555`. |
| 4 | Aventura page showing a **Miramar** browser title | ✅ Fixed | Confirmed the live bug via Google (`/aventura-roofing-contractor/` titled "Miramar…"). New title is correctly **"Aventura Roofing Contractor \| Pearl Roofing"**, driven per-city from `serviceAreas.ts`. |
| 5 | Roofing-types "Shingle Roofs" section using **tile** wording | ✅ Fixed | The Shingle Roofs page copy is entirely shingle-specific (`roofingTypes.ts`). Tile appears only in the cross-navigation/comparison, which is intentional. |
| 6 | "#1" spammy titles (Commercial, Roof Coating, Inspections…) | ✅ Fixed | Rewritten to natural, non-spammy titles. Verified: **0** `#1` occurrences in `<title>` tags. |
| 7 | Inconsistent city title suffixes ("Free Quote"/"Superior Care"/…) | ✅ Fixed | Consistent, natural title pattern across all 22 city pages. |

---

## 3. Route inventory — all 51 canonical URLs preserved

Every canonical URL from the brief is generated with its **exact path and
trailing slash** (`trailingSlash: 'always'`). Built and verified: **51 canonical
pages** + a styled 404 + `sitemap.xml`.

- **Main (9):** `/`, `/free-roofing-quote/`, `/about/`, `/gallery/`, `/faqs/`, `/testimonials/`, `/financing/`, `/contact/`, `/press-release-…long-term-protection/`
- **Services (14):** `/services/` + 13 service pages
- **Roofing types (5):** `/roofing-types/` + shingle / tile / metal / flat
- **Service areas (23):** `/service-areas/` + 21 cities under it + **`/aventura-roofing-contractor/`** (kept as a top-level URL, matching the live site)

See the full checklist in `README.md`.

---

## 4. Redirect & legacy-page report

Configured in `public/_redirects` (Netlify format; mirror in `vercel.json` /
`.htaccess` on other hosts). All are permanent **301**s.

| Legacy URL | → Destination | Reason |
|-----------|--------------|--------|
| `/commercial-roofing/`, `/residential-roofing/`, `/roof-repair/`, and other bare service URLs | `/services/<same>/` | Consolidate to canonical services structure |
| `/roof-types/` and `/roof-types/*` | `/roofing-types/` | Renamed section |
| `/local-service-area/` and `/local-service-area/*` | `/service-areas/...` | The live site indexed a duplicate `/local-service-area/` prefix (e.g. `/local-service-area/plantation-roofing-contractor/`). Consolidated to canonical. |
| `/contact-us/` | `/contact/` | Legacy contact URL |
| `/sample-page/`, `/coming-soon/`, `/hello-world/` | `/` | **Removed** irrelevant WordPress default pages (per brief) |

**Kept intentionally:** `/aventura-roofing-contractor/` is **not** redirected —
it remains a top-level canonical URL to match the live site.

> ⚠️ **Verify before launch:** confirm the real legacy URLs that currently
> return 200 on pearlroof.com (a full crawl of the live site, or the current
> WordPress redirect table, will confirm there are no others to preserve).

---

## 5. Content & asset inventory

| Asset | Status | Action needed |
|-------|--------|---------------|
| Page copy (services, cities, roofing types, about, etc.) | ✅ Written fresh — accurate, non-fabricated, SEO-structured | Optionally paste the original wording where you prefer it (all in `src/data/*.ts` and the page files) |
| Logo | Placeholder SVG lockup (`Logo.astro`) | Drop real logo at `public/images/pearl-roofing-logo.svg` |
| Gallery / project photos | **None imported** (site blocked) — gallery has a graceful empty state | Add real photos to `public/images/projects/` + entries in `src/data/projects.ts` |
| Testimonials / reviews | **None imported** — no placeholder reviews published (per brief) | Add genuine reviews in `src/data/reviews.ts` |
| Social share image (OG) | Referenced, not present | Add `public/images/pearl-roofing-og.jpg` (1200×630) |
| Hero photo | Not present (elegant CSS treatment used) | Optional: add `public/images/hero.jpg` |

See `public/images/README.md` for exact filenames.

---

## 6. Forms & integrations

- **Quote form** (`QuoteForm.astro`): multi-step, accessible, inline validation,
  honeypot spam protection, loading/success/error states, privacy notice.
- **Homepage hero mini-form:** compact 30-second lead capture.
- **Submission destination:** wired for **Netlify Forms** by default (no server
  code, no exposed credentials). **⚠️ The live site's real form-delivery
  destination could not be verified.** Before launch, confirm where leads must
  go and either (a) enable Netlify form notifications to that inbox, or (b)
  change the form `action`/backend in `QuoteForm.astro` and the hero form.
  **Never place API keys in client code.**
- **Analytics / conversion tracking:** a `trackEvent` stub captures all required
  events (phone clicks, quote clicks, form start/complete, financing, emergency,
  gallery). **⚠️ No analytics/GTM/call-tracking could be verified on the live
  site.** Wire the stub in `BaseLayout.astro` to GA4/Google Ads/GTM and confirm
  whether call-tracking should be installed.

---

## 7. SEO baseline & structured data

- Unique `<title>` + meta description per page; **one `<h1>` per page** (verified).
- Canonical tags on every page (exact trailing-slash URLs).
- Open Graph + Twitter Card metadata site-wide.
- Breadcrumbs (visible + `BreadcrumbList` schema) on interior pages.
- **Structured data:** `Organization` + `RoofingContractor` (LocalBusiness) on
  every page; `Service` on service/area pages; `FAQPage` where FAQs appear;
  `BreadcrumbList` on interior pages.
- **AggregateRating / Review schema is deliberately NOT emitted** until genuine,
  publicly verifiable reviews and a rating/count are provided — this avoids a
  structured-data policy violation. Enable it by setting `reviews.rating` and
  `reviews.count` in `site.ts` and adding reviews to `reviews.ts`.
- `sitemap.xml` lists only indexable canonical pages (404 excluded).
- `robots.txt` allows crawl, blocks legacy `/wp-admin/` etc., references sitemap.

---

## 8. Performance & accessibility

**Performance:** static HTML, near-zero third-party JS, self-hosted variable
fonts (no external font requests), lazy-loaded below-the-fold images,
`inlineStylesheets: 'auto'`, hashed long-cache assets, `compressHTML`, and image
dimensions set to protect CLS. The architecture is built to hit the Lighthouse
targets; **run Lighthouse on the deployed URL with real images** to confirm
(large unoptimized photos are the main risk — keep them WebP/AVIF).

**Accessibility (targeting WCAG 2.2 AA):** semantic landmarks, skip link,
keyboard-operable mega menus (click + keyboard, never hover-only), visible focus
rings, labelled forms with inline errors, accessible accordions (collapsed
content removed from the tab order), `prefers-reduced-motion` fully respected,
≥44–48px touch targets, and contrast-checked colors (bronze `#8a5f26` gives
≥4.5:1 with white text). **Recommend a final axe/Lighthouse a11y pass on the
deployed site.**

---

## 9. Remaining recommendations

1. **Confirm the phone number** and other flagged business facts in §1.
2. **Add real project photos** and **genuine reviews** — the two biggest visual
   gaps left by the crawl block.
3. **Confirm the lead-delivery destination** and wire form notifications.
4. **Install analytics/conversion tracking** via the provided stub.
5. **Do a full crawl of the live site** (or export the WordPress redirect table)
   to catch any additional legacy URLs that should 301.
6. **Run Lighthouse + axe** on the deployed URL and tune any real-image weight.
7. Decide whether to keep an editable CMS layer (e.g. a headless CMS or Decap/
   Netlify CMS pointed at the data files) so non-technical staff can edit copy.
