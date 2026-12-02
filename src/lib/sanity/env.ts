/**
 * Sanity configuration. The site runs without Sanity: when no project ID is
 * set, the data layer serves the local fallback content in src/content.
 */
export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const sanityApiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-01";

export const isSanityConfigured = Boolean(sanityProjectId);
