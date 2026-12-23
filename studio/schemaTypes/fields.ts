import { defineField } from "sanity";

/** Image with required alt text — alt is how visually impaired visitors "see" Aluna. */
export const imageWithAlt = (name: string, title: string, required = false) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alt text",
        type: "string",
        description: "Describe what is in the photo, e.g. “Bell tent beneath coconut palms”.",
        validation: (rule) => rule.required(),
      }),
      defineField({
        name: "altMs",
        title: "Alt text (Bahasa Melayu)",
        type: "string",
        description:
          "Optional. Shown on the Bahasa Melayu site; leave empty to use the English alt text.",
      }),
    ],
    validation: required ? (rule) => rule.required() : undefined,
  });

/**
 * The Bahasa Melayu site is the default. Each translatable field has an
 * optional "...Ms" twin in this fieldset; when it is empty the English text
 * is shown, so existing documents keep working untouched.
 */
export const malayFieldset = {
  name: "malay",
  title: "Bahasa Melayu",
  description: "Optional. Leave a field empty to show the English text on the BM site.",
  options: { collapsible: true, collapsed: false },
};

export const malay = (name: string, title: string, type: "string" | "text" = "string") =>
  defineField({
    name: `${name}Ms`,
    title: `${title} (BM)`,
    type,
    fieldset: "malay",
    ...(type === "text" ? { rows: 3 } : {}),
  });

export const displayOrder = defineField({
  name: "displayOrder",
  title: "Display order",
  type: "number",
  description: "Lower numbers appear first.",
  initialValue: 10,
});
