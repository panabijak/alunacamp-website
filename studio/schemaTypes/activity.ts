import { defineField, defineType } from "sanity";
import { displayOrder, imageWithAlt } from "./fields";

export const activity = defineType({
  name: "activity",
  title: "Activity",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    imageWithAlt("image", "Image"),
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
