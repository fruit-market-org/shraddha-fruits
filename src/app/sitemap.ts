import type { MetadataRoute } from "next";
import { BUSINESS, NAV_LINKS } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return NAV_LINKS.map((l) => ({
    url: `${BUSINESS.siteUrl}${l.href === "/" ? "" : l.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: l.href === "/" ? 1 : 0.7,
  }));
}
