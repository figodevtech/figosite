import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://figosoftwares.com.br/sitemap.xml",
    host: "https://figosoftwares.com.br",
  };
}
