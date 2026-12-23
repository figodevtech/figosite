import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: "https://figosoftwares.com.br",
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://figosoftwares.com.br/solucoes/concessionaria",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {url:"https://figosoftwares.com.br/solucoes/barberapp",lastModified,changeFrequency:"monthly",priority:0.8},
    {
      url: "https://figosoftwares.com.br/politica-de-privacidade",
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: "https://figosoftwares.com.br/exclusao-de-dados",
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
