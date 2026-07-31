import { SITE } from "@/lib/data";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const sections = [
    "",
    "#about",
    "#skills",
    "#projects",
    "#github",
    "#education",
    "#contact",
  ];

  return sections.map((section) => ({
    url: `${SITE.url}/${section}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: section === "" ? 1 : 0.7,
  }));
}
