import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { localeMeta, localePath, locales } from "@/i18n/config";

/** Add each secondary page here as it is built (Phase 6). Every page exists in both languages. */
const routes = [{ path: "/", priority: 1, changeFrequency: "weekly" as const }];

const absolute = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap(({ path, priority, changeFrequency }) =>
    locales.map((locale) => ({
      url: absolute(localePath(locale, path)),
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [localeMeta[l].htmlLang, absolute(localePath(l, path))]),
        ),
      },
    })),
  );
}
