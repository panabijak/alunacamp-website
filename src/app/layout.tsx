import type { Metadata, Viewport } from "next";
import { DM_Sans, Instrument_Serif, Italianno } from "next/font/google";
import { siteConfig } from "@/config/site";
import { campgroundJsonLd, serializeJsonLd } from "@/lib/seo/json-ld";
import "./globals.css";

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

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} · Camping in Lenggeng, Negeri Sembilan`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Aluna Campsite",
    "campsite Lenggeng",
    "camping Lenggeng",
    "campsite Negeri Sembilan",
    "family camping Negeri Sembilan",
    "camping near Kuala Lumpur",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#f4f5ea",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-MY"
      className={`${dmSans.variable} ${instrumentSerif.variable} ${italianno.variable}`}
    >
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-olive-800 px-5 py-3 text-cream-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(campgroundJsonLd()) }}
        />
      </body>
    </html>
  );
}
