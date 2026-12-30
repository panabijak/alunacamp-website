import { defineField, defineType } from "sanity";
import { displayOrder, imageWithAlt, malay, malayFieldset } from "./fields";

export const clubhousePhoto = defineType({
  name: "clubhousePhoto",
  title: "Clubhouse photo",
  type: "document",
  description:
    "The photos in the Clubhouse section. The layout is made for 12: the 1st, 6th and 11th are wide, so use landscape photos there and portrait ones for the rest.",
  fieldsets: [malayFieldset],
  fields: [
    imageWithAlt("image", "Photo", true),
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
      description: "Shown when a visitor opens the photo.",
    }),
    malay("caption", "Caption"),
    displayOrder,
  ],
  orderings: [
    {
      title: "Display order",
      name: "displayOrder",
      by: [{ field: "displayOrder", direction: "asc" }],
    },
  ],
  preview: { select: { title: "caption", subtitle: "image.alt", media: "image" } },
});
