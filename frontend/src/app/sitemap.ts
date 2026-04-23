import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: "http://localhost:3000", lastModified },
    { url: "http://localhost:3000/studio", lastModified }
  ];
}
