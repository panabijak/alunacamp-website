import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { lang as rootLang } from "next/root-params";
import { DM_Sans, Instrument_Serif, Italianno } from "next/font/google";
import { siteConfig } from "@/config/site";
import { hasLocale, homePath, localeMeta, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteSettings } from "@/lib/content";
import { campgroundJsonLd, serializeJsonLd } from "@/lib/seo/json-ld";
import "../globals.css";

/** Body & UI — the same family used in Aluna's social graphics. */
const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

/** Editorial display face: a refined, high-contrast serif in the spirit of Aluna's logo; its italic carries emphasis. */
const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument-serif",
});

/** One flourish word per heading (a free stand-in for a calligraphic script). */
const italianno = Italianno({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-italianno",
});

/** Both languages are prerendered: "/" (BM, served from /ms) and "/en". */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** hreflang for every page that exists in both languages (only the home page for now). */
const languageAlternates = {
  ...Object.fromEntries(locales.map((l) => [localeMeta[l].htmlLang, homePath(l)])),
  "x-default": homePath("ms"),
};

/**
 * The language is read with next/root-params rather than `await params`: it is
 * known at build time for every route, including the catch-all 404 whose other
 * params are not, so the layout (html lang, title) is always in the static shell.
 */
export async function generateMetadata(): Promise<Metadata> {
  const lang = await rootLang();
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  const { seo } = await getSiteSettings(lang);
  const description = seo?.description ?? meta.description;

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: seo?.title ?? meta.title, template: `%s · ${siteConfig.name}` },
    description,
    applicationName: siteConfig.name,
    keywords: meta.keywords,
    alternates: { canonical: homePath(lang), languages: languageAlternates },
    openGraph: {
      type: "website",
      locale: localeMeta[lang].ogLocale,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeMeta[l].ogLocale),
      siteName: siteConfig.name,
      title: siteConfig.name,
      description,
      url: homePath(lang),
      images: [
        { url: "/assets/aluna/brand/share.jpg", width: 1200, height: 630, alt: meta.shareAlt },
      ],
    },
    twitter: { card: "summary_large_image" },
    formatDetection: { telephone: false, address: false, email: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#f4f5ea",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await rootLang();
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const jsonLd = await campgroundJsonLd(lang);

  return (
    <html
      lang={localeMeta[lang].htmlLang}
      className={`${dmSans.variable} ${instrumentSerif.variable} ${italianno.variable}`}
    >
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-olive-800 px-5 py-3 text-cream-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {dict.a11y.skip}
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
      </body>
    </html>
  );
}
