import { defineField, defineType } from "sanity";
import { imageWithAlt, malay, malayFieldset } from "./fields";

export const announcement = defineType({
  name: "announcement",
  title: "Announcement",
  type: "document",
  fieldsets: [malayFieldset],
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
    malay("title", "Title"),
    malay("content", "Content", "text"),
  ],
  orderings: [
    { title: "Newest", name: "publishDateDesc", by: [{ field: "publishDate", direction: "desc" }] },
  ],
  preview: { select: { title: "title", subtitle: "publishDate", media: "image" } },
});
