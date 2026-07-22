# Pearl Roofing — Homepage Demo

A light, elegant, professional homepage for **Pearl Roofing**, built with plain
**HTML + CSS + Tailwind CSS**. This is a **single-page demo** — every other page
and link is a placeholder (`#`), and all photos are placeholder blocks.

## View it

Just open **`index.html`** in any browser. No build step, no dependencies.

Tailwind is loaded via the [Play CDN](https://tailwindcss.com/docs/installation/play-cdn)
(`<script src="https://cdn.tailwindcss.com">`), so styling works straight from
the file as long as you're online.

## Design

- **Light & warm:** off-white (`stone-50`) base, crisp white sections, soft shadows.
- **Elegant type:** *Playfair Display* headings + *Inter* body (Google Fonts).
- **Eye-catching accent:** amber (`amber-500`) used sparingly for CTAs, badges and highlights.
- **Responsive & accessible:** mobile menu, sticky mobile Call/Estimate bar, skip
  link, keyboard-focusable controls, and `prefers-reduced-motion` support.

## Images & video

- **Images:** royalty-free [Unsplash](https://unsplash.com) stock photos of homes,
  loaded via `images.unsplash.com`. Each `<img>` has an `onerror` fallback to a
  [picsum.photos](https://picsum.photos) image, so a real photo always shows even
  if a source URL changes. Swap these for **authentic Pearl Roofing project
  photos** before launch (replace the `src` on each `<img>`).
- **Video:** the "Watch" section embeds a YouTube video
  (`https://www.youtube.com/watch?v=vuBdKx3h5m0`) via a responsive, lazy-loaded
  privacy-friendly (`youtube-nocookie.com`) iframe.

## What's still placeholder

- All navigation/footer links → `#`
- Testimonials → clearly-marked placeholder quotes
- The "years of experience" badge and rating → labelled placeholders
- Business details shown (phone `(954) 599-5555`, license `#CCC1334713`,
  address) are for the demo — **confirm before using in production.**

## Editing

Everything lives in **`index.html`**. Change text directly in the markup, and
restyle using [Tailwind utility classes](https://tailwindcss.com/docs). Replace a
placeholder image block with a real photo like:

```html
<img src="assets/your-photo.jpg" alt="Description" class="w-full h-full object-cover" />
```

## Production note

The Play CDN is ideal for a demo. For a production launch, compile Tailwind to a
static CSS file (`npx tailwindcss -i input.css -o assets/tailwind.css --minify`)
and self-host the fonts for best performance.
