import { cacheLife, cacheTag } from "next/cache";
import { sanityClient } from "./client";

/** Every result carries this tag; the publish webhook (/api/revalidate) refreshes it. */
export const SANITY_TAG = "sanity";

/** GROQ gives `null` for an empty field; the site's types leave the field out instead. */
function dropNulls(value: unknown): unknown {
  if (Array.isArray(value)) return value.filter((item) => item !== null).map(dropNulls);
  if (value === null || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value)
      .filter(([, v]) => v !== null)
      .map(([k, v]) => [k, dropNulls(v)]),
  );
}

/**
 * Cached GROQ fetch, refreshed when Aluna publishes (webhook) and at least
 * every hour as a safety net. `undefined` means Sanity has no such document.
 *
 * Errors are thrown on purpose, never cached or replaced with local content:
 * Next.js then keeps serving the last good page and tries again, instead of
 * publishing prices that may be out of date.
 */
export async function sanityFetch<T>(
  query: string,
  params: Record<string, string | number | boolean> = {},
): Promise<T | undefined> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_TAG);

  if (!sanityClient) throw new Error("Sanity is not configured");
  const data: unknown = await sanityClient.fetch(query, params);
  return data === null ? undefined : (dropNulls(data) as T);
}
