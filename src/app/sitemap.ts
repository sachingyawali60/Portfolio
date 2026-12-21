import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/personal";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/experience", "/services", "/skills", "/blog", "/contact"];
  return routes.map((route) => ({ url: `${siteConfig.url}${route}`, lastModified: "2026-12-11", changeFrequency: route === "" ? "weekly" : "monthly", priority: route === "" ? 1 : 0.7 }));
}
