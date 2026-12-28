import type { MetadataRoute } from "next";
import { blogs } from "@/data/blogs";

const BASE_URL = "https://www.nanahearing.com";

const DEDICATED_GUIDE_IDS = new Set([
  "hearing-aid-clinic-bhubaneswar-guide",
  "hearing-aid-center-cuttack-guide",
]);

function parseBlogDate(dateStr: string): Date {
  const parsed = new Date(dateStr);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/hearing-aid-clinic-bhubaneswar`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/hearing-aid-clinic-kataka`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/hearing-aid-clinic-cuttack`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/hearing-aid-clinic-jajpur`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/branches`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/hearingAidTrial`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/hearing-aid-clinic-bhubaneswar-guide`,
      lastModified: parseBlogDate("December 19, 2026"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/cuttack/hearing-aid-center-cuttack-guide`,
      lastModified: parseBlogDate("December 19, 2026"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/submitPage`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const blogRoutes: MetadataRoute.Sitemap = blogs
    .filter((blog) => !DEDICATED_GUIDE_IDS.has(blog.id))
    .map((blog) => ({
      url: `${BASE_URL}/blog/${blog.id}`,
      lastModified: parseBlogDate(blog.date),
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  return [...staticRoutes, ...blogRoutes];
}
