import { defineField, defineType } from "sanity";
import { imageWithAlt } from "./fields";

export const announcement = defineType({
  name: "announcement",
  title: "Announcement",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "content", title: "Content", type: "text", rows: 3 }),
    imageWithAlt("image", "Image"),
    defineField({ name: "publishDate", title: "Publish date", type: "date" }),
    defineField({ name: "active", title: "Show on website", type: "boolean", initialValue: false }),
  ],
  orderings: [
    { title: "Newest", name: "publishDateDesc", by: [{ field: "publishDate", direction: "desc" }] },
  ],
  preview: { select: { title: "title", subtitle: "publishDate", media: "image" } },
});
