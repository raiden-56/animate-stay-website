# Emberwood — animated homestay site

A single-page homestay site built on Next.js 16 + Tailwind v4, with scroll-linked
animation throughout (Framer Motion) riding on Lenis inertial scrolling.

```bash
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Colour theme

Taken from the CSS custom properties published by
[clipcut.framer.ai](https://clipcut.framer.ai/) — a warm noir palette with an
ember accent. Defined as Tailwind theme tokens in `src/app/globals.css`.

| Token | Hex | Used for |
| --- | --- | --- |
| `ink` | `#090401` | page background |
| `surface` | `#100b08` | alternating sections, cards |
| `bark` | `#4e3a30` | warm brown, borders |
| `ember` | `#e8501a` | primary accent, CTAs, active states |
| `flame` | `#ff2626` | secondary accent |
| `cream` | `#f8f5f2` | type, hairlines (used at 8–100% alpha) |

Type: **Bricolage Grotesque** for display, **Inter** for body — both via
`next/font`. ClipCut pairs Bricolage with PP Neue Montreal, which is a
commercial licence, so Inter stands in for it.

## Where the references landed

**[createstudio.framer.media](https://createstudio.framer.media/)** — the
numbered `// 01` section markers, the live local clock in the hero, the
word-by-word manifesto, the stat counters, the four-step process rail and the
journal grid.

**[noir.framer.wiki](https://noir.framer.wiki/)** — the percentage preloader,
the credibility strip under the hero (rating, guest count), the numbered
services list whose rows wipe in ember and float the hovered photo at the
cursor, and the oversized cropped wordmark in the footer.

## Sections

`Hero` → `Ticker` → `Intro` → `Stays` → `Experiences` → `Gallery` → `Process` →
`Tariff` → `Testimonials` → `Faq` → `Journal` → `Booking` → `Footer`

## The animation layer

Reusable primitives live in `src/components/motion/`, so sections stay mostly
markup:

| Primitive | What it does |
| --- | --- |
| `Reveal` | fade + rise on enter; `stagger`/`staggerChild` variants for lists |
| `TextReveal` | headline lines/words slide up out of an overflow mask |
| `ScrollWords` | each word's opacity tied to the block's scroll progress |
| `Parallax` / `ParallaxImage` | vertical drift against scroll; the image variant over-scales so no edge shows |
| `Marquee` | infinite ticker, nudged sideways by scroll velocity |
| `Counter` | counts up once on enter |
| `Magnetic` | leans toward the cursor on hover |

Bigger scroll-driven set pieces are built inline in their sections:

- **Stays** — four room cards pin in turn and shrink as the next slides over,
  each with its own image parallax inside the pinned frame.
- **Gallery** — the section holds the viewport for 340vh while the photo rail
  travels horizontally, with a progress rail underneath.
- **Hero / Booking** — background photographs sink and scale while the copy
  lifts away faster.

`prefers-reduced-motion` is honoured globally in `globals.css`.

## Content

All copy, rates, FAQs and image URLs are in `src/lib/content.ts`. Photographs
are Unsplash placeholders — replace them with real photos of the property.

## Note on images

`next.config.ts` sets `images.unoptimized: true`. Next's optimizer refetches
remote images from the Node server, which fails behind a TLS-inspecting
corporate proxy (`UNABLE_TO_GET_ISSUER_CERT_LOCALLY`) even though the browser
loads them fine. Drop that line once the photographs are local files in
`/public`, or point `NODE_EXTRA_CA_CERTS` at the corporate root CA.
