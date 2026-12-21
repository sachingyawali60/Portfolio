import type { MetadataRoute } from "next";
import { articles } from "@/data/blog";
import { siteConfig } from "@/data/personal";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", lastModified: "2026-12-21", priority: 1 },
    { path: "/about", lastModified: "2026-12-21", priority: 0.8 },
    { path: "/experience", lastModified: "2026-12-21", priority: 0.8 },
    { path: "/services", lastModified: "2026-12-21", priority: 0.8 },
    { path: "/skills", lastModified: "2026-12-21", priority: 0.7 },
    { path: "/blog", lastModified: "2026-12-21", priority: 0.8 },
    { path: "/contact", lastModified: "2026-12-21", priority: 0.7 },
  ];
  const articleRoutes = articles
    .filter((article) => article.published)
    .map((article) => ({
      path: `/blog/${article.slug}`,
      lastModified: article.updated,
      priority: 0.7,
    }));

  return [...routes, ...articleRoutes].map((route) => ({
    url: `${siteConfig.url}${route.path}${route.path ? "/" : ""}`,
    lastModified: route.lastModified,
    changeFrequency: route.path === "" ? "weekly" : "monthly",
    priority: route.priority,
  }));
}
