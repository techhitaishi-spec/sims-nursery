import type { MetadataRoute } from "next";
import { programs } from "@/data/programs";
import { siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/faculty", "/programs", ...programs.map((p) => `/programs/${p.slug}`), "/learning-environment", "/facilities", "/activities", "/gallery", "/admissions", "/contact"];
  return pages.map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "monthly", priority: path === "" ? 1 : 0.7 }));
}
