import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/projects",
    "/skills",
    "/experience",
    "/education",
    "/resume",
    "/contact",
    "/blog",
  ];

  return routes.map((route) => ({
    url: `${siteConfig.seo.siteUrl}${route}`,
    lastModified: new Date(),
  }));
}
