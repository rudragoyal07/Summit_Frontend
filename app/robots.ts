import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/passes",
          "/events/",
          "/startup-expo",
          "/general-championship",
          "/sponsors",
          "/terms-and-conditions",
        ],
        disallow: ["/dashboard", "/login", "/signup", "/api/"],
      },
    ],
    sitemap: "https://esummit.in/sitemap.xml",
    host: "https://esummit.in",
  };
}
