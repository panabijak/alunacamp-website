# Aluna Campsite: website

The website for **Aluna Campsite**, a nature campsite in Lenggeng, Negeri
Sembilan, Malaysia. It aims to be warm, calm and photo-led, and to answer
six questions quickly:
_what is Aluna, where is it, why visit, where can I stay, what can I do, and
how do I book?_

The site is built from scratch. There is no WordPress.

---

## Tech stack

| Layer               | Choice                                         | Notes                                                                               |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------- |
| Framework           | **Next.js 16** (App Router, TypeScript strict) | Server Components by default; Cache Components enabled                              |
| Styling             | **Tailwind CSS v4**                            | Aluna design tokens in `src/app/globals.css`                                        |
| UI                  | Custom components using shadcn/ui conventions  | `cn()` + `class-variance-authority`; `components.json` ready for `npx shadcn add …` |
| Animation           | CSS scroll-driven animations                   | Zero JS, respects `prefers-reduced-motion` (see "Decisions")                        |
| CMS                 | **Sanity**                                     | Standalone Studio in `studio/`; site falls back to local content until connected    |
| Images              | `next/image` + `sharp`                         | AVIF/WebP, responsive sizes, blur placeholders                                      |
| Hosting             | **Vercel**                                     |                                                                                     |
| Database / bookings | _Not yet_                                      | Supabase and a booking system can be added later; see "Future architecture"         |

## Local setup

Requirements: **Node.js ≥ 20.9** and npm.

```bash
npm install
cp .env.example .env.local   # optional: the site runs without any env vars
npm run dev                  # http://localhost:3000
```

### Commands

| Command                           | What it does                                                                  |
| --------------------------------- | ----------------------------------------------------------------------------- |
| `npm run dev`                     | Start the dev server                                                          |
| `npm run build`                   | Production build                                                              |
| `npm run start`                   | Serve the production build                                                    |
| `npm run lint`                    | ESLint (Next.js core-web-vitals + TypeScript rules)                           |
| `npm run typecheck`               | TypeScript, no emit (run `dev` or `build` once first to generate route types) |
| `npm run format` / `format:check` | Prettier (with Tailwind class sorting)                                        |
| `npm run assets`                  | Optimise new photos and regenerate the image manifest (see "Asset workflow")  |

## Environment variables

See `.env.example`. **None are required for local development.**

| Variable                                | Required                      | Purpose                                                                                                                                          |
| --------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`                  | Once there is a custom domain | Canonical URLs, sitemap, Open Graph, structured data. On Vercel it defaults to the project's production domain. E.g. `https://alunacampsite.com` |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`         | No                            | Turns on Sanity. Leave blank to use the local content in `src/content`                                                                           |
| `NEXT_PUBLIC_SANITY_DATASET`            | No                            | Default `production`                                                                                                                             |
| `NEXT_PUBLIC_SANITY_API_VERSION`        | No                            | Default `2026-12-01`                                                                                                                             |
| `SANITY_API_READ_TOKEN`                 | No                            | Reserved for draft previews later (server-only)                                                                                                  |
| `NEXT_PUBLIC_SHOW_CONTENT_PLACEHOLDERS` | No                            | `true` (default) shows `[CONTENT NEEDED]` markers; `false` hides them and any section with no real content                                       |

Business details (WhatsApp, booking link, socials, address) are **not**
environment variables. They live in `src/config/site.ts`, and later in Sanity's
Site settings.

## Project structure

```
src/
├── app/                    routes, root layout, 404, sitemap, robots, icons, OG image
├── components/
│   ├── layout/             site header & footer, Section, SectionHeading
│   ├── navigation/         desktop nav, mobile menu (<dialog>), header scroll state
│   ├── booking/            book button (one wording), phone booking bar
│   ├── sections/           homepage sections (hero, visit, stay, statement, …)
│   ├── cards/              accommodation cards
│   ├── gallery/            mosaic + lightbox
│   ├── booking/            (reserved for booking UI)
│   └── ui/                 button, icons, wordmark, ContentNeeded placeholder
├── config/                 site.ts (business details, CTA URLs), navigation.ts
├── content/                local fallback content mirroring the Sanity schemas
│   └── generated/          image-manifest.json (written by `npm run assets`)
├── lib/
│   ├── sanity/             client, cached fetch, GROQ queries
│   ├── seo/                metadata helper, JSON-LD (schema.org Campground)
│   ├── utils/              cn(), sorting helpers
│   ├── content.ts          data access: Sanity → local fallback
│   ├── cta.ts              booking / WhatsApp / directions links
│   └── images.ts           localImage() helper reading the manifest
└── types/                  shared content types
studio/                     Sanity Studio (separate app, own package.json)
scripts/process-assets.mjs  image pipeline
public/assets/aluna/        web-ready Aluna photography
docs/                       content checklist, asset sources
```

## Design system

The look is **editorial**: a premium, magazine-like presentation with a clear
hierarchy, generous space and restrained UI, guided by the owner's reference
(the "Seasons" corporate website on Behance) as inspiration only, never
copied. It also follows two Claude Code design skills enabled for this project
(see "Design skills" below): **Taste Skill**'s rules for a _place_ page and
**UI UX Pro Max**'s accessibility and interaction checks. In short:
photographs, type and flat colour carry the page; the interface around them is
one ground, one ink, hairlines and one button style.

Defined as Tailwind v4 tokens in `src/app/globals.css`:

- **Colour.** The palette comes from Aluna's own social graphics: **cream**
  ground, a **cream-100** surface for the stay band, **forest** green for the
  main button and the one dark band (first-timer checklist), **charcoal** ink,
  and **ember** only for small labels such as "Promo price". Hairlines are
  charcoal at 15%. Flat colour only: no gradients, grain or glass, except the
  homepage header, which sits transparent over the hero photo and turns
  frosted cream once the page scrolls. All text pairs meet WCAG AA contrast.
- **Type.** **Instrument Serif** (400 and italic) for headings, figures and
  list names: a refined, high-contrast display face in the spirit of Aluna's
  logo, carried by size and tight tracking, never bold (the hero keeps its
  italic "into nature."). **DM Sans** for body and UI (400 and 500), matching
  Aluna's social graphics. Scale: `text-hero`, `text-display` (the address
  moment), `text-h1` (the close), `text-h2`, `text-statement`, `text-figure`
  (large figures), `text-h3`, `text-h4` (list names), `text-lead`. Labels,
  nav words and buttons are 12–13px **tracked capitals** (`label`), echoing
  "CAMPSITE" in the logo; the source text stays sentence case.
- **Layout.** `container-page` gives a 20px gutter on phones and 56px on wide
  screens (1328px of content at 1440, `--page-max` / `--page-pad`). One
  12-column grid with **two lines**: the left edge and the split line at
  column 7. Every section opens with a numbered **label row** on a hairline
  (`SectionLabel`: index on the left, the section's nav word on the split
  line), then `SectionHeading`: the large h2 on the left half and one
  supporting line on the right, level with the heading's foot. Sub-blocks
  (add-ons, coming soon, on site) repeat that split: name left, ruled rows
  right. Photographs are **square-cornered** and large: 4:5 portraits beside
  ruled facts, 5:4 package photos, an editorial photo grid of mixed sizes.
  Only the hero sets words on a photo, over a soft shade rising from its foot.
- **Components.** `ButtonLink`/`Button`: a filled main action (`primary`, or
  `light` on the photo), an outlined secondary on the hero photo
  (`outline-light`), and a text link with an arrow (`link`, `link-light`),
  all in tracked capitals. The main action always reads "Book your stay"
  (`BOOK_LABEL`) in the header, hero, close and the phone booking bar.
- **Motion.** The hero enters once on load (`animate-rise` for the words,
  `animate-fade` for the photo). Two scroll moments, pure CSS scroll-driven
  animations: the opening statement inks in word by word (`statement-word`),
  and the **photo band** between the prices and things to do opens from the
  page column to full-bleed as it scrolls in (`band-reveal`), the section
  transition. Then the hover/press layer (buttons step up 1px and press down,
  arrows nudge 3px, links draw their underline via `link-draw` /
  `link-quiet`, linked photos zoom 1.03 inside their frame). Nothing else
  moves on scroll. Everything rests under `prefers-reduced-motion`.

### Design skills

Two Claude Code skills live in `.claude/skills/`, so they load in every
session on this project, local or cloud (see `.claude/skills/README.md`):

- **UI UX Pro Max** (`ui-ux-pro-max`, from `nextlevelbuilder/ui-ux-pro-max-skill`):
  searchable UI/UX guidance: styles, palettes, type pairings, UX and
  accessibility rules. Its search tool needs Python 3.
- **Taste Skill** (`design-taste-frontend`, from `Leonxlnx/taste-skill`): rules
  for company websites that don't look templated. The copy here leaves out the
  upstream asset kit and browser scripts. Its demo-only rules (such as hiding
  phone numbers and using `.example` contacts) don't apply, because Aluna's
  contact details are real and confirmed.

Claude picks them up when a request fits, or call them directly with
`/ui-ux-pro-max` and `/design-taste-frontend`. Google Chrome's Modern Web
Guidance stays enabled as a plugin in `.claude/settings.json`.

## Content accuracy

The site **never invents** prices, facilities, activities, policies, reviews,
travel times or other business claims. Missing information renders as a
clearly marked `[CONTENT NEEDED]` placeholder (`src/components/ui/content-needed.tsx`).
The full list of what Aluna needs to supply is in
**[`docs/content-checklist.md`](docs/content-checklist.md)**.

Before launch, either fill everything in or set
`NEXT_PUBLIC_SHOW_CONTENT_PLACEHOLDERS=false` to hide the remaining markers and empty sections.

## Asset workflow

Real Aluna photography is the source of truth. **Do not replace it with stock
images**, and never label a generic photo as Aluna.

1. Download originals from the official Google Drive folder ("ALUNA CONTENT").
2. Drop them into `assets-source/<folder>/`. The folder is git-ignored, so
   originals never enter the repo. `<folder>` is one of `hero`, `campsite`,
   `gallery` or `facilities`.
3. Run `npm run assets`. Each photo is rotated, converted to sRGB, resized
   (hero 2560px, others 2048px), compressed and **stripped of EXIF/GPS
   metadata**, then written to `public/assets/aluna/<folder>/<slug>.jpg`. The
   script also rebuilds `src/content/generated/image-manifest.json` (sizes and
   blur placeholders).
4. Reference the image with `localImage("/assets/aluna/…", "descriptive alt text")`.

Which Drive file each web image came from is recorded in
[`docs/asset-sources.md`](docs/asset-sources.md). Once Sanity is live, editors
upload photos directly in the Studio and Sanity's CDN handles them.

## Sanity CMS

The site works without Sanity. The data layer (`src/lib/content.ts`) reads from
Sanity when `NEXT_PUBLIC_SANITY_PROJECT_ID` is set, and otherwise uses the local
content in `src/content/`. Queries are cached with `"use cache"` and tagged
`sanity`. If Sanity is connected but a collection is empty, that section shows
its empty state. If Sanity can't be reached, the local content is shown, so the
page never breaks.

**Schemas** (`studio/schemaTypes/`): Site settings (singleton), Accommodation
(with structured prices: option, promo price and usual price), Add-on, Facility,
Activity, Gallery photo, FAQ and Announcement. They match the types
in `src/types/content.ts`, so add a field to both places at once.

### Set up

```bash
cd studio
npm install
cp .env.example .env          # add SANITY_STUDIO_PROJECT_ID (create a project at sanity.io/manage)
npm run dev                   # Studio at http://localhost:3333
npm run deploy                # hosts the Studio at https://aluna-campsite.sanity.studio
```

Then set `NEXT_PUBLIC_SANITY_PROJECT_ID` (and dataset) for the website. In
Sanity → API → CORS origins, add the site URL and `http://localhost:3000`.

**Planned for Phase 5:** move the remaining hardcoded settings
(`src/config/site.ts`) into Site settings, seed the CMS with the local content,
and add a webhook route that calls `revalidateTag("sanity")` on publish.

## SEO

- Metadata, canonical URLs, Open Graph and Twitter cards (`src/app/layout.tsx`, `src/lib/seo/metadata.ts`)
- `sitemap.xml` and `robots.txt` (`src/app/sitemap.ts`, `src/app/robots.ts`)
- schema.org **Campground** JSON-LD using the official Maps link and confirmed address only (`src/lib/seo/json-ld.ts`)
- A share image cut from the real hero photo (`src/app/opengraph-image.jpg`)
- Semantic landmarks, a single H1, and descriptive alt text on every photo

## Deployment (Vercel)

1. Make sure the site is on the `main` branch: Vercel deploys `main` to
   production, and every other branch gets its own preview URL.
2. Import the GitHub repo into Vercel. It auto-detects Next.js, so no extra
   config is needed and no environment variables are required. The site uses
   the Vercel production domain automatically.
3. Plan: Vercel's Terms limit the free Hobby plan to personal or
   non-commercial use, so a business site needs **Pro** (14-day free trial).
4. Add the custom domain in Vercel → Domains (HTTPS is automatic), then set
   `NEXT_PUBLIC_SITE_URL` to it, plus the Sanity variables when ready.
5. Optional: enable Vercel Analytics / Speed Insights.
6. Submit `https://<domain>/sitemap.xml` in Google Search Console, and make
   sure the Google Business Profile links to the site.

Deploy the Studio separately with `cd studio && npm run deploy`.

## Decisions

- **No Framer Motion yet.** Every current animation (hero entrance, the
  statement's word-by-word scroll moment, hover/press, dialog fades) is pure
  CSS, which keeps the homepage JS small. Add `motion` when an interaction
  genuinely needs it.
- **Standalone Studio** instead of embedding it at `/studio`. This keeps the
  website's dependencies and build lean, and Sanity hosts the Studio for free.
- **Native `<dialog>`** for the mobile menu and lightbox. It gives focus
  trapping, Escape-to-close and focus return without a UI library.
- **No map embed.** The visit section links the address to Aluna's Google Maps
  place instead of embedding a map: it loads no third-party frame, and on a
  phone the link opens the Maps app, which is what visitors use to drive there.
- **Navigation uses homepage anchors** until the secondary pages exist (Phase 6).
  Change the `href`s in `src/config/navigation.ts` when they do.

## Future architecture

```
Next.js ─┬─ Sanity CMS            (now: schemas + data layer ready)
         ├─ Supabase              (later: enquiries, availability)
         ├─ Booking system        (later: getBookingHref() in src/lib/cta.ts is the single switch)
         └─ Payment gateway       (later)
```

The UI only talks to `src/lib/content.ts` and `src/lib/cta.ts`, so new back
ends plug in there without rewriting components.

## Roadmap

- [x] **Phase 1–3.** Foundation, design system, real Aluna visual direction
- [x] **Phase 4 (first pass).** Full homepage
- [ ] **Phase 5.** Connect Sanity, seed content, revalidation webhook
- [ ] **Phase 6.** Stay, Facilities, Experience, Gallery, FAQ, Contact and Privacy pages (only those with real content)
- [ ] **Phase 7–9.** SEO and performance pass, QA, Vercel deployment
