import { revalidateTag } from "next/cache";
import { after } from "next/server";
import { isValidSignature, SIGNATURE_HEADER_NAME } from "@sanity/webhook";
import { homePath, locales } from "@/i18n/config";
import { SANITY_TAG } from "@/lib/sanity/fetch";

/**
 * Called by a Sanity webhook each time something is published, so the change
 * shows on the site right away. Only requests signed with
 * SANITY_REVALIDATE_SECRET are accepted. Every page shares one tag: there is
 * little content, and one publish can touch several sections.
 */
export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    console.error("[sanity] SANITY_REVALIDATE_SECRET is not set; publish webhook ignored");
    return Response.json({ message: "Webhook secret not configured" }, { status: 503 });
  }

  const body = await request.text();
  const signature = request.headers.get(SIGNATURE_HEADER_NAME);
  if (!signature || !(await isValidSignature(body, signature, secret))) {
    return Response.json({ message: "Invalid signature" }, { status: 401 });
  }

  // "max" keeps the last good page up while the new one is made, also when Sanity
  // is down ({ expire: 0 } would show visitors an error then). The page is only
  // remade when somebody opens it, so open it here instead of leaving the first
  // visitor, often the editor checking their change, with the old one.
  revalidateTag(SANITY_TAG, "max");
  after(() =>
    Promise.allSettled(locales.map((locale) => fetch(new URL(homePath(locale), request.url)))),
  );
  return Response.json({ revalidated: true });
}
