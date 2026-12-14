import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const pages = [
  { path: "", changeFrequency: "monthly" as const, priority: 1 },
  { path: "/privacy", changeFrequency: "yearly" as const, priority: 0.2 },
  { path: "/terms", changeFrequency: "yearly" as const, priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, changeFrequency, priority }) => {
    const languages = { es: `${SITE_URL}${path}`, en: `${SITE_URL}/en${path}` };
    return [
      { url: languages.es, changeFrequency, priority, alternates: { languages } },
      { url: languages.en, changeFrequency, priority: priority * 0.9, alternates: { languages } },
    ];
  });
}
