import { defineArrayMember, defineField, defineType } from "sanity";
import {
  displayOrder,
  imageWithAlt,
  malay,
  malayFieldset,
  priceFields,
  pricePreview,
} from "./fields";

export const accommodation = defineType({
  name: "accommodation",
  title: "Accommodation",
  type: "document",
  description: "A campsite, a clubhouse room, or a stay that is coming soon.",
  fieldsets: [malayFieldset],
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description:
        "Used in links to this card. Clubhouse rooms start with “clubhouse-room-”, so “See the clubhouse rooms” finds them.",
      options: { source: "name" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Short description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(220),
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Open", value: "open" },
          { title: "Coming soon", value: "coming-soon" },
          { title: "Currently unavailable", value: "unavailable" },
        ],
        layout: "radio",
      },
      initialValue: "coming-soon",
      validation: (rule) => rule.required(),
    }),
    imageWithAlt("coverImage", "Cover image"),
    defineField({
      name: "gallery",
      title: "Gallery",
      type: "array",
      of: [imageWithAlt("photo", "Photo", true)],
    }),
    defineField({
      name: "features",
      title: "What's included",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "pricing",
      title: "Prices",
      type: "array",
      description: "One line per option (e.g. 2 pax, 4 pax). Amounts in RM.",
      of: [
        defineArrayMember({
          type: "object",
          name: "priceOption",
          fields: [
            defineField({
              name: "label",
              title: "Option",
              type: "string",
              description: "e.g. “4 pax” or “End room”. Leave blank if there is only one price.",
            }),
            defineField({
              name: "labelMs",
              title: "Option (BM)",
              type: "string",
              description: "Optional, e.g. “4 orang”. Leave empty to use the English option.",
            }),
            ...priceFields,
          ],
          preview: pricePreview,
        }),
      ],
    }),
    defineField({
      name: "priceUnit",
      title: "What the price covers",
      type: "string",
      description: "e.g. “per night” or “per room, per night”.",
    }),
    defineField({
      name: "priceNote",
      title: "Price note",
      type: "string",
      description: "e.g. “Breakfast: RM10 per person”.",
    }),
    defineField({
      name: "bookingCta",
      title: "Booking button",
      description: "Only to give this stay its own button text or link.",
      options: { collapsible: true, collapsed: true },
      type: "object",
      fields: [
        defineField({
          name: "label",
          title: "Label",
          type: "string",
          description: "Optional. Leave empty for “Book” and the name, e.g. “Book Saujana”.",
        }),
        defineField({
          name: "labelMs",
          title: "Label (BM)",
          type: "string",
          description: "Optional. Leave empty to use the English label.",
        }),
        defineField({
          name: "href",
          title: "Link (optional)",
          type: "url",
          description: "Leave blank to use the site-wide booking link / WhatsApp.",
        }),
      ],
    }),
    malay("name", "Name"),
    malay("summary", "Summary", "text"),
    defineField({
      name: "featuresMs",
      title: "What's included (BM)",
      type: "array",
      of: [{ type: "string" }],
      fieldset: "malay",
      description: "Optional. Leave empty to use the English list.",
    }),
    malay("priceUnit", "Price unit"),
    malay("priceNote", "Price note"),
    displayOrder,
  ],
  orderings: [
    {
      title: "Display order",
      name: "displayOrder",
      by: [{ field: "displayOrder", direction: "asc" }],
    },
  ],
  preview: { select: { title: "name", subtitle: "status", media: "coverImage" } },
});
