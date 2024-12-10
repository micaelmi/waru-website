import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://warupiracaia.com.br",
      lastModified: new Date().toISOString(),
    },
    {
      url: "https://warupiracaia.com.br/accommodations",
      lastModified: new Date().toISOString(),
    },
    {
      url: "https://warupiracaia.com.br/place",
      lastModified: new Date().toISOString(),
    },
    {
      url: "https://warupiracaia.com.br/piracaia",
      lastModified: new Date().toISOString(),
    },
    {
      url: "https://warupiracaia.com.br/contact",
      lastModified: new Date().toISOString(),
    },
  ];
}
