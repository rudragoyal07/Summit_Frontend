import type { MetadataRoute } from "next";
import { EVENTS } from "@/data/events";

const BASE = "https://esummit.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE}/passes`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${BASE}/startup-expo`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/general-championship`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/sponsors`, lastModified: now, changeFrequency: "weekly", priority: 0.75 },
    { url: `${BASE}/terms-and-conditions`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
  ];

  const eventRoutes: MetadataRoute.Sitemap = EVENTS.filter((e) => e.slug !== "coming-soon").map((e) => ({
    url: `${BASE}/events/${e.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...eventRoutes];
}
