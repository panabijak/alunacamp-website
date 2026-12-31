# Aluna Campsite: website

The website for **Aluna Campsite**, a nature campsite in Lenggeng, Negeri
Sembilan, Malaysia. It aims to be warm, calm and photo-led, and to answer
six questions quickly:
_what is Aluna, where is it, why visit, where can I stay, what can I do, and
how do I book?_

The site is built from scratch. There is no WordPress. It is bilingual:
**Bahasa Melayu** (the default, at `/`) and **English** (at `/en`); see
"Languages" below.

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

| Command                           | What it does                                                                      |
| --------------------------------- | --------------------------------------------------------------------------------- |
| `npm run dev`                     | Start the dev server                                                              |
| `npm run build`                   | Production build                                                                  |
| `npm run start`                   | Serve the production build                                                        |
| `npm run lint`                    | ESLint (Next.js core-web-vitals + TypeScript rules)                               |
| `npm run typecheck`               | TypeScript, no emit (run `dev` or `build` once first to generate route types)     |
| `npm run format` / `format:check` | Prettier (with Tailwind class sorting)                                            |
| `npm run assets`                  | Optimise new photos and regenerate the image manifest (see "Asset workflow")      |
| `npm run seed`                    | Copy the local content and photos into an empty Sanity dataset (see "Sanity CMS") |

## Environment variables

See `.env.example`. **None are required for local development.**

| Variable                                | Required                      | Purpose                                                                                                                                          |
| --------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`                  | Once there is a custom domain | Canonical URLs, sitemap, Open Graph, structured data. On Vercel it defaults to the project's production domain. E.g. `https://alunacampsite.com` |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`         | No                            | Turns on Sanity. Leave blank to use the local content in `src/content`                                                                           |
| `NEXT_PUBLIC_SANITY_DATASET`            | No                            | Default `production`                                                                                                                             |
| `NEXT_PUBLIC_SANITY_API_VERSION`        | No                            | Default `2026-12-01`                                                                                                                             |
| `SANITY_REVALIDATE_SECRET`              | With Sanity                   | Secret shared with the publish webhook, so edits show right away. Server-only                                                                    |
| `SANITY_API_WRITE_TOKEN`                | No                            | Only on your computer, to run `npm run seed` once. Never on Vercel                                                                               |
| `SANITY_API_READ_TOKEN`                 | No                            | Reserved for draft previews later (server-only)                                                                                                  |
| `NEXT_PUBLIC_SHOW_CONTENT_PLACEHOLDERS` | No                            | `true` (default) shows `[CONTENT NEEDED]` markers; `false` hides them and any section with no real content                                       |

Business details (WhatsApp, booking link, socials, address) are **not**
environment variables. They live in Sanity's Site settings, with a local fallback
in `src/content/site-settings.ts`.

## Project structure

```
src/
├── app/
│   ├── [lang]/             root layout, home page and 404, once per language (ms, en)
│   └── …                   sitemap, robots, icons (shared by both languages)
├── i18n/                   locales, dictionaries/ (ms.ts, en.ts), shared strings
├── proxy.ts                language routing (BM at "/", English at "/en", cookie)
├── components/
│   ├── i18n/               BM | EN language switcher
│   ├── layout/             site header & footer, Section, SectionHeading
│   ├── navigation/         desktop nav, mobile menu (<dialog>), header scroll state
│   ├── booking/            book button (one wording), phone booking bar
│   ├── sections/           homepage sections (hero, visit, stay, statement, …)
│   ├── cards/              accommodation cards
│   ├── gallery/            mosaic + lightbox
│   ├── booking/            (reserved for booking UI)
│   └── ui/                 button, icons, wordmark, ContentNeeded placeholder
├── config/                 site.ts (name, URL), navigation.ts
├── content/                local fallback content mirroring the Sanity schemas
│   └── generated/          image-manifest.json (written by `npm run assets`)
├── lib/
│   ├── sanity/             client, cached fetch, GROQ queries
│   ├── seo/                metadata helper, JSON-LD (schema.org Campground)
│   ├── utils/              cn(), sorting helpers
│   ├── content.ts          data access per language: Sanity → local fallback
│   ├── localize.ts         bilingual local content → one language
│   ├── cta.ts              booking / WhatsApp / directions links
│   └── images.ts           localImage() helper reading the manifest
└── types/                  shared content types
studio/                     Sanity Studio (separate app, own package.json)
scripts/process-assets.mjs  image pipeline
public/assets/aluna/        web-ready Aluna photography
docs/                       content checklist, asset sources
```

## Design system

The look follows the owner's chosen reference, the "Seasons" glamping website
on Behance (used as inspiration only, never copied): soft, organic and
premium, with olive and butter colour fields, very large italic serif titles
with one script flourish word, rounded photographs and framed cards. It also
follows two Claude Code design skills enabled for this project (see "Design
skills" below), **Taste Skill** and **UI UX Pro Max**, for accessibility,
copy and interaction checks.

Defined as Tailwind v4 tokens in `src/app/globals.css`:

- **Colour.** A pale green-grey **mist** ground (the `cream-*` tokens),
  **olive** for the stay section, the checklist band, the footer and the main
  button, **butter** and **sage** for card fills and the titles on olive, and
  **lime** for highlights (the marker behind "Bring your people.", the promo
  pill, checked boxes). Ink is charcoal tinted towards olive. Flat colour only,
  except the hero's shade and the homepage header, which sits transparent over
  the hero photo and turns frosted mist once the page scrolls. All text pairs
  meet WCAG AA contrast.
- **Type.** **Instrument Serif** (400 and italic) for headings, figures and
  list names; section titles are very large italics (`text-h2`).
  **Italianno** sets one flourish word per heading (`script` utility, e.g.
  "_Stays_ and prices"), a free stand-in for the reference's calligraphic
  script. The hero mixes the script with tall serif capitals (`caps`). **DM
  Sans** for body and UI (400 and 500), matching Aluna's social graphics.
  Labels are 13px sentence case. `cn()` knows the custom sizes (see
  `src/lib/utils`), so `text-h2` survives a colour class after it.
- **Layout.** `container-page` gives a 20px gutter on phones and 56px on wide
  screens (1328px of content at 1440). Section heads are centred
  (`SectionHeading`: the title, then one line under it); About opens with a
  small outlined pill (`SectionLabel`). Content sits in **framed cards**
  (`card-outer` + `card-inner`: a tinted card with an inner hairline frame
  and a small dot), alternating butter and sage. Photographs have **rounded
  corners** (`rounded-photo`, 16px on phones, 24px from tablets). Only the hero
  sets words on a photo.
- **Components.** `ButtonLink`/`Button`: a rounded pill for the main action
  (`primary` olive, `light` butter on the photo, `lime` on olive), an outlined
  pill on the hero photo (`outline-light`), and a text link with an arrow
  (`link`, `link-light`). The close uses the main action as a round button.
  Features and statuses are outlined `pill`s. The main action always reads
  "Book your stay" (`BOOK_LABEL`) in the header, hero, close and the phone
  booking bar.
- **Motion.** The hero enters once on load (`animate-rise`, `animate-fade`).
  Two scroll moments, pure CSS scroll-driven animations: the opening statement
  inks in word by word (`statement-word`), and the **photo band** between the
  clubhouse and things to do opens from a rounded frame in the page column to
  full-bleed (`band-reveal`). Then the hover/press layer (buttons step up 1px
  and press down, arrows nudge 3px, links draw their underline, linked photos
  zoom 1.03 inside their frame). Everything rests under
  `prefers-reduced-motion`.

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

## Languages

The site is in **Bahasa Melayu** (default) and **English**. The Malay copy is
written for Malaysian visitors (warm, plain, not word-for-word); brand names
and established terms stay as they are (Aluna Campsite, Saujana, Bayu, Rimba, clubhouse, WhatsApp, Google Maps, Threads), and Aluna's own "Panduan
Newbie" names the first-timer checklist.

- **Routes.** `/` is Bahasa Melayu and `/en` is English. Both are built from
  the same pages in `src/app/[lang]/` and prerendered statically. `src/proxy.ts`
  serves BM at the root (internally from `/ms`), redirects `/ms/...` to the
  root, and sends a visitor who chose English to `/en`. Browser language is
  not used: first-time visitors always get BM.
- **Choosing a language.** The `BM | EN` selector sits in the hero (right of
  the foot row), the footer's legal row and the phone menu; the header is
  unchanged. Switching is a client-side navigation (no full reload) that keeps
  the scroll position, and stores the choice in the `NEXT_LOCALE` cookie for a
  year, so a returning visitor keeps their language.
- **Interface text** lives in `src/i18n/dictionaries/en.ts` and `ms.ts`. The
  Malay file is typed against the English one, so a string missing in either
  language fails the build. Times and drive time come from
  Site settings (one 24-hour time, written per language by `formatTime()`); WhatsApp messages are pre-filled in
  the visitor's language.
- **Content** in `src/content/` holds each text as `{ en, ms }` (names,
  summaries, features, prices' labels, add-ons, activities, facilities,
  gallery captions and every photo's alt text). `src/lib/localize.ts` turns it
  into one language for the page.
- **Sanity.** Every translatable field has an optional Bahasa Melayu twin
  (`nameMs`, `summaryMs`, `featuresMs`, `altMs`, …) in a "Bahasa Melayu"
  fieldset. Queries take `$lang` and fall back to the English field when the
  BM one is empty, so existing documents keep working untouched.
- **SEO.** `<html lang>` is `ms-MY` or `en-MY`; each language has its own
  title and description, a canonical URL, `hreflang` links (with
  `x-default` → BM), its Open Graph locale and its own entry in the sitemap.
- **Adding a page.** Put it under `src/app/[lang]/`, link it with
  `localePath(locale, "/path")`, use `createMetadata({ locale, … })`, and add
  its path to `src/app/sitemap.ts`.

## Sanity CMS

Aluna edits the site's content in the Studio at
**<https://aluna-campsite.sanity.studio>** (code in `studio/`; project `ai6uusc6`,
dataset `production`). The site works without Sanity too: the data layer (`src/lib/content.ts`) reads from Sanity when
`NEXT_PUBLIC_SANITY_PROJECT_ID` is set, and otherwise uses the local content in
`src/content/`.

| In the Studio    | On the site                                                                       |
| ---------------- | --------------------------------------------------------------------------------- |
| Site settings    | Address, map link, drive time, check-in/out, WhatsApp, social, Google search text |
| Stays and prices | The stay cards, "Coming soon", and "Camping from RM…"                             |
| Tent rental      | Tent prices                                                                       |
| Add-ons          | Breakfast, BBQ pit and other extras                                               |
| Clubhouse photos | The Clubhouse section                                                             |
| Things to do     | The activities list                                                               |
| Facilities       | The facilities list                                                               |
| Gallery          | The photo grid and "See all photos"                                               |

Still in code: headings and other interface text (`src/i18n/dictionaries`), the
first-timer checklist, and the large photos between sections (hero, About, photo
band, Things to do, Getting here, close). FAQ and Announcement schemas are
written but not in the Studio, because the site has no section for them yet.

**How it behaves**

- **Publishing** calls the webhook `/api/revalidate`, which refreshes both
  languages within seconds. Without the webhook, changes show within about an hour.
- **Sanity is down:** visitors keep seeing the last good page, and the site
  recovers by itself. A new deployment fails instead of going live with old
  content; the last one stays up. (`prebuild` clears the results saved by the previous
  build, which would otherwise bring old prices back.)
- **An empty list** hides its section. Local content does not come back.
- **Photos:** the crop and focus point set in the Studio are used on the site.
- **Schemas** (`studio/schemaTypes/`) match the types in `src/types/content.ts`
  and the queries in `src/lib/sanity/queries.ts`. Change all three together.

### Set up

Done in December 2026: the project, its content and photos (`npm run seed`), the
Studio, and a webhook to `https://alunacamp-website.vercel.app/api/revalidate`.

The website uses Sanity once these are set in Vercel, before a deployment:

- `NEXT_PUBLIC_SANITY_PROJECT_ID`: `ai6uusc6`
- `SANITY_REVALIDATE_SECRET`: the same secret as the webhook's

**When the domain changes,** update the webhook's URL (sanity.io/manage → API →
Webhooks), or edits take up to an hour to show.

**After changing a schema,** put the Studio online again. Sign in with `npx sanity
login` first, or set `SANITY_AUTH_TOKEN`:

```bash
cd studio && npm install && npm run deploy
```

**To start again in another project,** create it with a **public** `production`
dataset, put its ID and a token that may write in `.env.local`, and run
`npm run seed`. It stops if there is content already. Delete the token afterwards.

No CORS origin is needed: the site only reads Sanity on the server.

## SEO

- Metadata per language, canonical URLs, `hreflang`, Open Graph and Twitter cards (`src/app/[lang]/layout.tsx`, `src/lib/seo/metadata.ts`)
- `sitemap.xml` with both languages, and `robots.txt` (`src/app/sitemap.ts`, `src/app/robots.ts`)
- schema.org **Campground** JSON-LD using the official Maps link and confirmed address only (`src/lib/seo/json-ld.ts`)
- A share image cut from the real hero photo (`public/assets/aluna/brand/share.jpg`, alt text per language)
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
- [ ] **Phase 5.** Sanity: project, content, Studio and webhook are live; set the two variables in Vercel
- [ ] **Phase 6.** Stay, Facilities, Experience, Gallery, FAQ, Contact and Privacy pages (only those with real content)
- [ ] **Phase 7–9.** SEO and performance pass, QA, Vercel deployment
