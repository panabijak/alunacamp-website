import { defineField, defineType } from "sanity";
import { displayOrder, malay, malayFieldset } from "./fields";

export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  fieldsets: [malayFieldset],
  fields: [
    defineField({
      name: "question",
      title: "Question",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "answer",
      title: "Answer",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      description: "e.g. Booking, Camping, Getting here",
    }),
    malay("question", "Question"),
    malay("answer", "Answer", "text"),
    displayOrder,
  ],
  orderings: [
    {
      title: "Display order",
      name: "displayOrder",
      by: [{ field: "displayOrder", direction: "asc" }],
    },
  ],
  preview: { select: { title: "question", subtitle: "category" } },
});
