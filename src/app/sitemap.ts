import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

/** sitemap.xml - tells Google which pages exist. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "weekly"],
    ["/services", 0.9, "monthly"],
    ["/pricing", 0.9, "monthly"],
    ["/work", 0.8, "weekly"],
    ["/big-projects", 0.8, "monthly"],
    ["/about", 0.7, "yearly"],
    ["/contact", 0.9, "yearly"],
    ["/privacy", 0.2, "yearly"],
  ];
  const demos = projects.filter((p) => p.demoUrl.startsWith("/")).map((p) => p.demoUrl);
  return [
    ...pages.map(([path, priority, changeFrequency]) => ({ url: `${site.url}${path === "/" ? "" : path}`, lastModified: now, changeFrequency, priority })),
    ...demos.map((path) => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
