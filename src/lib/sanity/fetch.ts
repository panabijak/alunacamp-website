import { cacheLife, cacheTag } from "next/cache";
import { sanityClient } from "./client";

/**
 * Cached GROQ fetch. Results are cached for hours and tagged so a Sanity
 * webhook can refresh them on publish (revalidateTag("sanity")) — Phase 5.
 *
 * Returns `null` when Sanity isn't configured or the request fails, so callers
 * can fall back to local content instead of breaking the page.
 */
export async function sanityFetch<T>(
  query: string,
  params: Record<string, string | number | boolean> = {},
  tags: string[] = [],
): Promise<T | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity", ...tags);

  if (!sanityClient) return null;
  try {
    return await sanityClient.fetch<T>(query, params);
  } catch (error) {
    console.error("[sanity] fetch failed, using fallback content", error);
    return null;
  }
}
