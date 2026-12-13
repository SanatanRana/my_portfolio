import type { MetadataRoute } from "next";
import { profileData } from "@/data/profile";
import { projectsData } from "@/data/projects";
import { businessVentures } from "@/data/business";
import { getAllBlogPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || profileData.domain;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/journey",
    "/education",
    "/skills",
    "/projects",
    "/business",
    "/goals",
    "/gallery",
    "/achievements",
    "/blog",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const projectRoutes = projectsData.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const businessRoutes = businessVentures.map((b) => ({
    url: `${baseUrl}/business/${b.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  const blogRoutes = getAllBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...businessRoutes, ...blogRoutes];
}
