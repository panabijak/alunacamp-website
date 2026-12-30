import { defineField, defineType, type StringRule } from "sanity";

/** A 24-hour time. The site writes it per language: "3:00 pm" / "3.00 petang". */
const timeField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "string",
    group: "business",
    description: "24-hour time, e.g. 15:00. The site shows it as “3:00 pm” and “3.00 petang”.",
    validation: (rule: StringRule) =>
      rule.required().regex(/^([01]\d|2[0-3]):[0-5]\d$/, { name: "24-hour time, e.g. 15:00" }),
  });

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "business", title: "Address & times", default: true },
    { name: "contact", title: "Contact & booking" },
    { name: "social", title: "Social" },
    { name: "seo", title: "Google search" },
  ],
  fields: [
    defineField({
      name: "location",
      title: "Address",
      type: "object",
      group: "business",
      fields: [
        defineField({
          name: "streetAddress",
          title: "Street address",
          type: "string",
          description:
            "The part after the last comma (the village) is also shown large in “Getting here”.",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "postalCode",
          title: "Postcode",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "locality",
          title: "Town",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "region",
          title: "State",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: "mapsUrl",
      title: "Google Maps link",
      type: "url",
      group: "business",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "travelTime",
      title: "Driving time from Kuala Lumpur",
      type: "string",
      group: "business",
      description: "Just the time, e.g. “1 hr 10 min”. The site adds “about”.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "travelTimeMs",
      title: "Driving time from Kuala Lumpur (BM)",
      type: "string",
      group: "business",
      description: "e.g. “1 jam 10 minit”. Leave empty to use the English one.",
    }),
    timeField("checkInTime", "Check-in from"),
    timeField("checkOutTime", "Check-out by"),
    defineField({
      name: "whatsapp",
      title: "WhatsApp number",
      type: "string",
      group: "contact",
      description:
        "With country code, digits only, e.g. 60123456789. Every booking button opens a chat with this number.",
      validation: (rule) => rule.required().regex(/^\d{8,15}$/, { name: "digits only" }),
    }),
    defineField({
      name: "bookingUrl",
      title: "Booking link",
      type: "url",
      group: "contact",
      description:
        "Only once Aluna has a booking system: every booking button then opens this link instead of WhatsApp.",
    }),
    defineField({
      name: "phone",
      title: "Phone",
      type: "string",
      group: "contact",
      description: "Optional, shown in the footer.",
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      group: "contact",
      description: "Optional, shown in the footer.",
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: "socialLinks",
      title: "Social links",
      type: "object",
      group: "social",
      fields: [
        defineField({ name: "instagram", title: "Instagram", type: "url" }),
        defineField({ name: "tiktok", title: "TikTok", type: "url" }),
        defineField({ name: "threads", title: "Threads", type: "url" }),
        defineField({ name: "facebook", title: "Facebook", type: "url" }),
        defineField({
          name: "firstTimeChecklistPost",
          title: "First-time checklist post",
          type: "url",
          description: "Linked under the first-timer checklist.",
        }),
      ],
    }),
    defineField({
      name: "seo",
      title: "Google search",
      type: "object",
      group: "seo",
      description:
        "The title and text of Aluna in search results. Leave a field empty to use the website's own text.",
      fields: [
        defineField({
          name: "title",
          title: "Title",
          type: "string",
          validation: (rule) => rule.max(65).warning("Google cuts titles off at about 60 letters."),
        }),
        defineField({
          name: "description",
          title: "Description",
          type: "text",
          rows: 3,
          validation: (rule) =>
            rule.max(170).warning("Google cuts descriptions off at about 160 letters."),
        }),
        defineField({
          name: "titleMs",
          title: "Title (BM)",
          type: "string",
          validation: (rule) => rule.max(65).warning("Google cuts titles off at about 60 letters."),
        }),
        defineField({
          name: "descriptionMs",
          title: "Description (BM)",
          type: "text",
          rows: 3,
          validation: (rule) =>
            rule.max(170).warning("Google cuts descriptions off at about 160 letters."),
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
