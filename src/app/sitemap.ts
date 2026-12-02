import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/** Add each secondary page here as it is built (Phase 6). */
const routes = [{ path: "/", priority: 1, changeFrequency: "weekly" as const }];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    changeFrequency,
    priority,
  }));
}
