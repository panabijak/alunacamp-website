import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageMetadataInput = {
  title?: string;
  description?: string;
  /** Route path, e.g. "/stay". Used for the canonical URL. */
  path?: string;
};

/**
 * Per-page metadata with a canonical URL. Open Graph / Twitter defaults
 * (including the share image) are inherited from the root layout.
 */
export function createMetadata({
  title,
  description,
  path = "/",
}: PageMetadataInput = {}): Metadata {
  return {
    title,
    description: description ?? siteConfig.description,
    alternates: { canonical: path },
    openGraph: {
      title: title ? `${title} · ${siteConfig.name}` : siteConfig.name,
      description: description ?? siteConfig.description,
      url: path,
    },
  };
}
