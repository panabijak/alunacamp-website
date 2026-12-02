import { defineField, defineType } from "sanity";
import { displayOrder, imageWithAlt } from "./fields";

export const accommodation = defineType({
  name: "accommodation",
  title: "Accommodation",
  type: "document",
  description: "A way to stay at Aluna — Campsite today; Cabin, Caravan and more later.",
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
      name: "price",
      title: "Price",
      type: "string",
      description: "Shown as written, e.g. “From RM50 per pitch / night”.",
    }),
    defineField({
      name: "bookingCta",
      title: "Booking button",
      type: "object",
      fields: [
        defineField({
          name: "label",
          title: "Label",
          type: "string",
          initialValue: "Book Your Stay",
        }),
        defineField({
          name: "href",
          title: "Link (optional)",
          type: "url",
          description: "Leave blank to use the site-wide booking link / WhatsApp.",
        }),
      ],
    }),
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
