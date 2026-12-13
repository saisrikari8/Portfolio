import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/research", "/resume"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date("2026-12-12"),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.85,
  }));

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: new Date("2026-12-12"),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...projectRoutes];
}
