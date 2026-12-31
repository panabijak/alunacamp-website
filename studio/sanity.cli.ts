import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "ai6uusc6",
    dataset: process.env.SANITY_STUDIO_DATASET ?? "production",
  },
  // https://aluna-campsite.sanity.studio, updated with `npm run deploy`.
  deployment: { appId: "vhob7v0hx0jc7y384xl8kath" },
});
