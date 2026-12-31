import { defineConfig } from "sanity";
import { structureTool, type StructureBuilder } from "sanity/structure";
import { schemaTypes, singletonTypes } from "./schemaTypes";

/** A list of documents, in the order the website shows them. */
const collection = (S: StructureBuilder, type: string, title: string) =>
  S.documentTypeListItem(type)
    .title(title)
    .child(
      S.documentTypeList(type)
        .title(title)
        .defaultOrdering([{ field: "displayOrder", direction: "asc" }]),
    );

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
      collection(S, "accommodation", "Stays and prices"),
      collection(S, "tentRental", "Tent rental"),
      collection(S, "addOn", "Add-ons"),
      S.divider(),
      collection(S, "clubhousePhoto", "Clubhouse photos"),
      collection(S, "activity", "Things to do"),
      collection(S, "facility", "Facilities"),
      collection(S, "galleryImage", "Gallery"),
    ]);

export default defineConfig({
  name: "aluna",
  title: "Aluna Campsite",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "ai6uusc6",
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
