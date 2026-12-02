# Content checklist: what Aluna needs to supply

The site never invents business details. Anything not yet confirmed shows a
**[CONTENT NEEDED]** marker on the page. Search the code for `ContentNeeded` or
`null as string | null` to find each one.

Once a detail is confirmed, add it in **Sanity** (preferred, Phase 5) or in
`src/config/site.ts`, and its marker disappears.

## Contact & booking (highest priority, since these drive conversions)

- [ ] **WhatsApp number** (international format, e.g. `60123456789`) → `siteConfig.contact.whatsappNumber`.
      Turns on every "WhatsApp Aluna" button. "Book Your Stay" then opens WhatsApp with a ready-made message.
- [ ] **Booking link**, if Aluna uses a booking system → `siteConfig.booking.url`
- [ ] Phone number and/or email (optional)
- [ ] **Check-in and check-out times**

## Stay

- [ ] **Campsite price** (per pitch / per night / per person, written as it should appear)
- [ ] **What's included** with a pitch (e.g. pitch size, power, parking, number of people). Only what's true.
- [ ] Cabin and caravan: names, descriptions, photos and opening timeline, when ready to announce

## Facilities & activities

- [ ] **Confirmed facilities list** (name + one-line description each)
- [ ] **Confirmed activities** (name + one-line description, photo if available)

## Location

- [ ] Confirm the address shown on the site (taken from Aluna's Google Maps listing):
      _Lot 1100A, Kg Ulu Jelatok, 71750 Lenggeng, Negeri Sembilan_
- [ ] **Driving time from Kuala Lumpur** and any arrival directions or landmarks

## Social

- [ ] Instagram URL
- [ ] TikTok URL
- [ ] Facebook URL (if used)
- [ ] URL of the **"First-Time Camping Checklist"** post, for the "Save the checklist post" button

## Brand & legal

- [ ] Official logo file (SVG preferred). The site currently uses a text wordmark.
- [ ] Privacy policy wording, or approval of a draft, before the Privacy Policy page is built
- [ ] Permission to show the people visible in the gallery photos
      (`friends-taking-in-the-view`, `evening-grill-overlook`)
- [ ] FAQ questions and answers, which enable the FAQ page and nav item

## Already confirmed and used

- Business name, Aluna Campsite, and location in Lenggeng, Negeri Sembilan
- Official Google Maps location
- Current offer: tent camping is open; cabin and caravan are coming soon
- Aluna's own tagline _"A little closer to nature."_ (from its launch posts)
- First-time camping checklist (from Aluna's social carousel)
- Photography from the official asset library (see `docs/asset-sources.md`)
