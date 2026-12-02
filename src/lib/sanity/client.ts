import { createClient, type SanityClient } from "@sanity/client";
import { isSanityConfigured, sanityApiVersion, sanityDataset, sanityProjectId } from "./env";

/** Read-only client for published content. `null` until Sanity is configured. */
export const sanityClient: SanityClient | null = isSanityConfigured
  ? createClient({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      apiVersion: sanityApiVersion,
      useCdn: true,
      perspective: "published",
    })
  : null;
