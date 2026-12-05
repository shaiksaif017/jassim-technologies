import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/contact", priority: 0.9 },
    { path: "/about", priority: 0.8 },
    { path: "/work", priority: 0.7 },
  ];
  const now = new Date();
  return routes.map((r) => ({ url: `${SITE_URL}${r.path}`, lastModified: now, changeFrequency: "monthly", priority: r.priority }));
}
