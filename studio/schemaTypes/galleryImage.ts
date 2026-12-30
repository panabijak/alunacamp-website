import { defineField, defineType } from "sanity";
import { displayOrder, imageWithAlt, malay, malayFieldset } from "./fields";

export const galleryImage = defineType({
  name: "galleryImage",
  title: "Gallery photo",
  type: "document",
  description:
    "The homepage shows the first 7 photos by display order; the 2nd and 3rd should be portrait. The rest are in “See all photos”.",
  fieldsets: [malayFieldset],
  fields: [
    imageWithAlt("image", "Photo", true),
    defineField({ name: "caption", title: "Caption", type: "string" }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Campsite", value: "campsite" },
          { title: "Nature", value: "nature" },
          { title: "Moments", value: "moments" },
          { title: "Facilities", value: "facilities" },
          { title: "Activities", value: "activities" },
        ],
      },
      validation: (rule) => rule.required(),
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
  preview: { select: { title: "caption", subtitle: "category", media: "image" } },
});
