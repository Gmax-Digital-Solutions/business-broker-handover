import type { MetadataRoute } from "next";
import { isDemo, siteUrl } from "@/config/env";
import { site } from "@/config/site";
import { listings } from "@/content/listings";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isDemo) return [];
  const pages = [
    "",
    ...site.nav.map((l) => l.href),
    ...listings.map((l) => `/buying/${l.slug}`),
    "/privacy",
  ];
  return pages.map((path) => ({ url: `${siteUrl}${path}` }));
}
