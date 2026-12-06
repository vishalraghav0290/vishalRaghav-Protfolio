import type { MetadataRoute } from "next";
import { caseStudies, projectURL } from "@/lib/projects";
import { site } from "@/lib/selection";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site, changeFrequency: "daily", priority: 1 },
    ...caseStudies.map(({ slug }) => ({ url: projectURL(slug), priority: 0.9 })),
    ...["platform-work", "learning", "resume", "education"].map(path => ({ url: site + "/" + path })),
  ];
}
