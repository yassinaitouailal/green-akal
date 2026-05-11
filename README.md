# Green Akal — Premium eco-tourism website

A cinematic, multilingual Next.js website for **Green Akal**, a Moroccan eco-tourism retreat near Agadir.

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** — custom olive / cream / terracotta palette
- **Framer Motion** — reveal, parallax, marquee, scroll-driven animation
- **Lenis** — smooth inertia scrolling
- **Custom JSON i18n** — English + French

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build && npm start
```

## Project layout

```
/locales/en.json          ← all English copy
/locales/fr.json          ← all French copy
/public/image/*           ← original media (names preserved exactly)
/src/app/                 ← Next.js App Router (layout.tsx, page.tsx, globals.css)
/src/components/          ← Hero, About, Host, Outdoor, Culinary, Activities,
                            Sustainability, Products, Gallery, Testimonials,
                            BookingCTA, Footer, Navbar, LoadingScreen, …
/src/i18n/I18nProvider.tsx
/src/lib/media.ts         ← central map of all asset paths
```

## Editing the copy

Every visible string lives in `/locales/en.json` and `/locales/fr.json`. To edit a section, find its key (e.g. `hero.title_line1`) and change the value in **both** files.

## Editing the media

All assets live in `/public/image/`. Filenames are **preserved exactly** as delivered. To swap an asset, replace the file in `/public/image/` with the same filename. To add a new asset, drop it in and register it in `/src/lib/media.ts`.

## Switching languages

A two-letter switcher (EN / FR) lives in the navbar and footer. The choice is persisted to `localStorage` under `ga-locale`. On first visit, the browser language is auto-detected.

## Customising the brand

- Palette → `tailwind.config.ts`
- Fonts → `src/app/layout.tsx` (Cormorant Garamond + Inter + Caveat)
- Animations → `src/components/Reveal.tsx`, `tailwind.config.ts` keyframes

## Sections, in order

1. **Hero** — fullscreen cinematic video + emotional headline + CTAs
2. **About Green Akal** — storytelling, stats, side collage
3. **Meet Your Host** — round portrait, languages, signature
4. **Outdoor Experience** — full-bleed image + inline nature video + feature grid
5. **Culinary** — dark earthy palette, meal image, menu list, food video
6. **Activities & Traditions** — 4 immersive activity cards
7. **Transition Video** — cinematic separator
8. **Eco & Sustainability** — parallax photos + 3 eco pillars
9. **Homemade Products** — 3-card shop showcase + lemon-tree backdrop
10. **Cinematic Gallery** — masonry of photos + videos with lightbox
11. **Testimonials** — staggered organic cards
12. **Booking CTA** — fullscreen final video + WhatsApp button
13. **Footer** — contact, socials, language switcher

## Contact placeholder

WhatsApp number and email are placeholders — search and replace:

- `wa.me/212600000000` → real WhatsApp link
- `hello@greenakal.com` → real email

---

Handcrafted with care for Green Akal.
