import { defineField, defineType } from "sanity";
import { displayOrder, malay, malayFieldset } from "./fields";

export const addOn = defineType({
  name: "addOn",
  title: "Add-on",
  type: "document",
  description: "A priced extra guests can add to their stay (BBQ pit, mattress…).",
  fieldsets: [malayFieldset],
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "price",
      title: "Price (RM)",
      type: "number",
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: "unit",
      title: "Unit",
      type: "string",
      description: "Optional, e.g. “per kg” or “per 5 pcs”.",
    }),
    defineField({
      name: "note",
      title: "Note",
      type: "string",
      description: "e.g. what's included, or conditions.",
    }),
    malay("name", "Name"),
    malay("unit", "Unit"),
    malay("note", "Note"),
    displayOrder,
  ],
  orderings: [
    {
      title: "Display order",
      name: "displayOrder",
      by: [{ field: "displayOrder", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", price: "price", unit: "unit" },
    prepare: ({ title, price, unit }) => ({
      title,
      subtitle: `RM${price ?? "?"}${unit ? ` ${unit}` : ""}`,
    }),
  },
});
