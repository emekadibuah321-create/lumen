import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://lumen-bice-nine.vercel.app";
  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/signin`, lastModified: new Date() },
  ];
}