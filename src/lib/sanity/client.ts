import { createClient, type SanityClient } from "@sanity/client";
import { isSanityConfigured, sanityApiVersion, sanityDataset, sanityProjectId } from "./env";

/**
 * Read-only client for published content. `null` until Sanity is configured.
 *
 * `useCdn` is off because Next.js already caches every result: right after a
 * publish, Sanity's own CDN can still hold the old version, and the page would
 * then cache that.
 */
export const sanityClient: SanityClient | null = isSanityConfigured
  ? createClient({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      apiVersion: sanityApiVersion,
      useCdn: false,
      perspective: "published",
    })
  : null;
