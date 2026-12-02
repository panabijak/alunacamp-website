import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "business", title: "Business", default: true },
    { name: "contact", title: "Contact & booking" },
    { name: "social", title: "Social" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "businessName",
      title: "Business name",
      type: "string",
      group: "business",
      initialValue: "Aluna Campsite",
    }),
    defineField({ name: "tagline", title: "Tagline", type: "string", group: "business" }),
    defineField({
      name: "location",
      title: "Location",
      type: "object",
      group: "business",
      fields: [
        defineField({ name: "streetAddress", title: "Street address", type: "string" }),
        defineField({ name: "locality", title: "Town", type: "string", initialValue: "Lenggeng" }),
        defineField({ name: "postalCode", title: "Postcode", type: "string" }),
        defineField({
          name: "region",
          title: "State",
          type: "string",
          initialValue: "Negeri Sembilan",
        }),
      ],
    }),
    defineField({
      name: "mapsUrl",
      title: "Google Maps link",
      type: "url",
      group: "business",
      initialValue: "https://maps.app.goo.gl/65fop6kV58h9Usgt5",
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp number",
      type: "string",
      group: "contact",
      description: "International format, digits only — e.g. 60123456789.",
      validation: (rule) => rule.regex(/^\d{8,15}$/, { name: "digits only" }),
    }),
    defineField({
      name: "contactInformation",
      title: "Contact information",
      type: "object",
      group: "contact",
      fields: [
        defineField({ name: "phone", title: "Phone", type: "string" }),
        defineField({
          name: "email",
          title: "Email",
          type: "string",
          validation: (rule) => rule.email(),
        }),
        defineField({ name: "checkIn", title: "Check-in time", type: "string" }),
        defineField({ name: "checkOut", title: "Check-out time", type: "string" }),
      ],
    }),
    defineField({
      name: "bookingUrl",
      title: "Booking link",
      type: "url",
      group: "contact",
      description: "External booking system, once available.",
    }),
    defineField({
      name: "socialLinks",
      title: "Social links",
      type: "object",
      group: "social",
      fields: [
        defineField({ name: "instagram", title: "Instagram", type: "url" }),
        defineField({ name: "tiktok", title: "TikTok", type: "url" }),
        defineField({ name: "facebook", title: "Facebook", type: "url" }),
        defineField({
          name: "firstTimeChecklistPost",
          title: "First-time checklist post",
          type: "url",
        }),
      ],
    }),
    defineField({
      name: "seo",
      title: "SEO defaults",
      type: "object",
      group: "seo",
      fields: [
        defineField({ name: "title", title: "Default title", type: "string" }),
        defineField({
          name: "description",
          title: "Default description",
          type: "text",
          rows: 3,
          validation: (rule) => rule.max(170),
        }),
        defineField({ name: "shareImage", title: "Share image", type: "image" }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
