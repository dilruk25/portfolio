import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://dilruk25.github.io/portfolio/",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
