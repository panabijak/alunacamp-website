/**
 * Fixed facts about the website itself. Business details that Aluna edits
 * (address, WhatsApp, check-in times, social links…) are in the CMS under Site
 * settings; read them with getSiteSettings() from src/lib/content.ts. Their
 * local fallback is src/content/site-settings.ts.
 */

/**
 * Public site URL for canonical links, sitemap, Open Graph and structured data.
 * 1. NEXT_PUBLIC_SITE_URL — set this once Aluna has its own domain.
 * 2. On Vercel, the project's production domain (set automatically by Vercel).
 * 3. Local development.
 */
function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = explicit || (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/$/, "");
}

export const siteConfig = {
  name: "Aluna Campsite",
  shortName: "Aluna",
  url: siteUrl(),
  country: "Malaysia",
  countryCode: "MY",
} as const;
