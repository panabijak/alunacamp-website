import { defineField, defineType } from "sanity";
import { displayOrder, malay, malayFieldset, priceFields, pricePreview } from "./fields";

export const tentRental = defineType({
  name: "tentRental",
  title: "Tent rental",
  type: "document",
  description: "A tent for rent, per night, on top of a camp pitch.",
  fieldsets: [malayFieldset],
  fields: [
    defineField({
      name: "label",
      title: "Tent size",
      type: "string",
      description: "e.g. “4 pax”",
      validation: (rule) => rule.required(),
    }),
    ...priceFields,
    malay("label", "Tent size"),
    displayOrder,
  ],
  orderings: [
    {
      title: "Display order",
      name: "displayOrder",
      by: [{ field: "displayOrder", direction: "asc" }],
    },
  ],
  preview: pricePreview,
});
