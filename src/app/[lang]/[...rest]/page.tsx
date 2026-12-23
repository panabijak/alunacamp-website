import { notFound } from "next/navigation";

/**
 * Any address that is not a page. The proxy sends every unknown path under a
 * language (e.g. /abc → /ms/abc), so this catch-all hands it to that
 * language's not-found page, inside the site's layout.
 */
export default function UnknownPage() {
  notFound();
}
