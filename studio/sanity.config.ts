import { defineConfig } from "sanity";
import { structureTool, type StructureBuilder } from "sanity/structure";
import { schemaTypes, singletonTypes } from "./schemaTypes";

/** Editor-friendly sidebar: Site settings as a single document, then collections. */
const structure = (S: StructureBuilder) =>
  S.list()
    .title("Aluna")
    .items([
      S.listItem()
        .title("Site settings")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      S.documentTypeListItem("accommodation").title("Stay (accommodation)"),
      S.documentTypeListItem("addOn").title("Add-ons"),
      S.documentTypeListItem("facility").title("Facilities"),
      S.documentTypeListItem("activity").title("Activities"),
      S.documentTypeListItem("galleryImage").title("Gallery"),
      S.documentTypeListItem("faq").title("FAQs"),
      S.documentTypeListItem("announcement").title("Announcements"),
    ]);

export default defineConfig({
  name: "aluna",
  title: "Aluna Campsite",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "",
  dataset: process.env.SANITY_STUDIO_DATASET ?? "production",
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    // Singletons can't be created from the "new document" menu.
    templates: (templates) => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? actions.filter(
            ({ action }) => action && ["publish", "discardChanges", "restore"].includes(action),
          )
        : actions,
  },
});
