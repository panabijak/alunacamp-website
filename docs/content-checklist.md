# Content checklist: what Aluna needs to supply

The site never invents business details. Anything not yet confirmed shows a
**[CONTENT NEEDED]** marker on the page. Search the code for `ContentNeeded` to
find each one.

Once a detail is confirmed, add it in **Sanity** (preferred, Phase 5) or in
`src/config/site.ts` / `src/content/`, and its marker disappears.

## Still needed

### Stay

- [ ] **Air mattress and air pillow.** Camp prices are now pitch only. Are these still included,
      or does a tent rental include them? The site no longer says they are.
- [ ] Queen + Single Room: a photo that shows the single bed.
- [ ] Clubhouse rooms: confirm each has its own bathroom, and how many guests fit.
- [ ] Is Luxe Camp's tent the bell tent in the photos? Aluna said to show it for now (unconfirmed).
- [ ] **Basic Camp photo.** The card now shows the sand pitch (`gallery/sand-pitch-under-palms.jpg`),
      chosen by the site owner. A photo with a tent on the pitch would be better still.
- [ ] When the promo ends, or keep showing the usual prices crossed out?
- [ ] Cabin and caravan: still "coming soon"? Add names, details and photos when ready to announce.

### Facilities

- [ ] **Lights at the pitches.** Planned; update `src/content/facilities.ts` once they are in.
- [ ] **Clubhouse indoor pool.** The section leads with Aluna's edited photo of it finished. Confirm it looks
      like this now, what it is for and who may use it.
- [ ] **Clubhouse toilet.** Confirm the one in the Clubhouse section is for every guest.
- [ ] **Clubhouse coffee machine.** It is old, so Aluna will test it first; add it once it works.
- [ ] Cabin plug points: the cabins have them; say so when the cabins open for booking.

### Activities

- [ ] **Darts.** The note said "rasa ada dekat office" (probably at the office). It is listed on the site for now; confirm or remove it.

### Languages

- [ ] **Review the Bahasa Melayu copy.** All BM text is in `src/i18n/dictionaries/ms.ts`
      and the `ms:` fields of `src/content/`. Ask Aluna to read it once for tone and wording
      (for example "Panduan Newbie" as the menu name for the first-timer checklist, "Tempah
      sekarang" for the booking button).
- [ ] Once Sanity is connected, fill in the optional "Bahasa Melayu" fields; empty ones
      show the English text.

### Other

- [ ] Phone and email, if Aluna wants them shown in addition to WhatsApp
- [ ] Facebook URL, if used
- [ ] Arrival directions or landmarks for the final stretch (optional)
- [ ] Privacy policy wording, or approval of a draft, before the Privacy Policy page is built
- [ ] FAQ questions and answers, which enable the FAQ page and nav item

## Confirmed and on the site

- Business name, Aluna Campsite, and the official Google Maps location
- Address from Aluna's Google Maps listing: _Lot 1100A, Kg Ulu Jelatok, 71750 Lenggeng, Negeri Sembilan_
- **WhatsApp:** +60 11-3345 8593. Every "Book" button opens WhatsApp with a pre-filled message.
- **Prices** (promo, with the usual price crossed out; December 2026 poster):
  - Camp pitch only: Basic Camp RM69 (usual RM80), Luxe Camp RM89 (RM100)
  - Tent rental: 2 pax RM40 (RM50), 4 pax RM80 (RM100), 6 pax RM170 (RM200)
  - Clubhouse rooms with AC: 1 queen RM250 (RM300), 1 queen + 1 single RM300 (RM350)
- **Add-ons:**
  - Breakfast RM15 per person, for all guests
  - Air mattress (single) RM20
  - BBQ pit RM35, with tongs and grill mesh; lost items charged separately
  - Charcoal RM10 per kg
  - Fire starter RM3 per 5 pcs
  - Full BBQ set RM45
  - Birthday setup RM100
- **Activities:** campfire, movie night (projector), ping pong, frisbee, darts, bowling kampung,
  mini football, bubbles for kids, healing chairs
- **Toilets and showers:** Basic Camp uses shared toilets; Luxe Camp has a private toilet. Showers
  for both, without hot water.
- **Prayer space, dishwashing sinks and free parking close to the pitches.**
- **No Wi-Fi;** phone signal is fine on every network.
- **Clubhouse:** rooms are bookable. The shared space is always open to every guest (confirmed by the
  owner, December 2026), with dining tables, a pool table, toys, board games and a fridge. Food is
  planned.
- **Plug points:** at the clubhouse, where campers can charge their phones (and in the cabins, not
  open yet). None at the camping pitches.
- **Check-in 3:00 pm, check-out 12:00 pm**
- **Driving time from Kuala Lumpur:** about 1 hr 10 min (measured by Aluna at midday)
- **Social:** [Instagram](https://www.instagram.com/alunacampsite/),
  [TikTok](https://www.tiktok.com/@aluna.campsite), [Threads](https://www.threads.com/@alunacampsite),
  and the [first-time checklist post](https://www.threads.com/@alunacampsite/post/DgHIWuiEyqs)
- Permission to show the people in the gallery photos (`friends-taking-in-the-view`, `evening-grill-overlook`)
  and in the Clubhouse section (`clubhouse-shared-space`, `clubhouse-indoor-pool`, `clubhouse-playing-pool`; owner, December 2026)
- Aluna's own tagline _"A little closer to nature."_ (from its launch posts)
- **Official logo** (from Aluna's "LOGO" Drive folder), vectorised from the Canva PDF as
  `public/assets/aluna/brand/aluna-logo.svg`. Used in the header, mobile menu and footer, recoloured
  to suit each surface. The faint drop shadow in the Canva export is left out on the web.
- First-time camping checklist (from Aluna's social carousel)
- Photography from the official asset library (see `docs/asset-sources.md`)
