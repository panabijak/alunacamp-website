import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    // Serve modern formats; Next.js picks the best one the browser accepts.
    formats: ["image/avif", "image/webp"],
    // Next 16 only allows quality 75 unless listed here.
    qualities: [60, 75, 85],
    remotePatterns: [
      // Images managed in Sanity CMS.
      { protocol: "https", hostname: "cdn.sanity.io" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
