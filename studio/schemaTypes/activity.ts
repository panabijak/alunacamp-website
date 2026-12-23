import { defineField, defineType } from "sanity";
import { displayOrder, imageWithAlt, malay, malayFieldset } from "./fields";

export const activity = defineType({
  name: "activity",
  title: "Activity",
  type: "document",
  fieldsets: [malayFieldset],
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    imageWithAlt("image", "Image"),
    malay("name", "Name"),
    malay("description", "Description", "text"),
    displayOrder,
  ],
  orderings: [
    {
      title: "Display order",
      name: "displayOrder",
      by: [{ field: "displayOrder", direction: "asc" }],
    },
  ],
  preview: { select: { title: "name", subtitle: "description", media: "image" } },
});
