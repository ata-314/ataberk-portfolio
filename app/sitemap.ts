import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/url";
import { work } from "@/content/work";
import { contactPath } from "@/content/contact";
import { privacyPath } from "@/content/privacy";
import { guides, guidePath, guideAlternates } from "@/content/guides";
import { services, servicePath, serviceAlternates } from "@/content/services";
import { films, FILMS_SERVICE } from "@/content/films";

const BASE = BASE_URL;
const abs = (paths: Record<string, string>) =>
  Object.fromEntries(Object.entries(paths).map(([k, v]) => [k, `${BASE}${v}`]));

// Every page in both languages, each entry naming its translation (hreflang).
// lastmod only where the content carries a real date (guides, services that
// were revised): stamping every URL with the build time on each deploy would
// tell crawlers that everything changed when nothing did.
export default function sitemap(): MetadataRoute.Sitemap {
  const latest = (dates: (string | undefined)[]) => {
    const real = dates.filter((d): d is string => Boolean(d)).sort();
    return real.length ? { lastModified: new Date(real[real.length - 1]) } : {};
  };
  const pair = (path: string, priority: number): MetadataRoute.Sitemap =>
    (["tr", "en"] as const).map((l) => ({
      url: `${BASE}/${l}${path}`,
      changeFrequency: "monthly",
      priority,
      alternates: { languages: abs({ tr: `/tr${path}`, en: `/en${path}`, "x-default": `/tr${path}` }) },
    }));

  return [
    ...pair("", 1),
    ...pair("/about", 0.8),
    ...(["tr", "en"] as const).map((l) => ({
      url: `${BASE}${contactPath(l)}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      alternates: { languages: abs({ tr: contactPath("tr"), en: contactPath("en"), "x-default": contactPath("tr") }) },
    })),
    ...pair("/lab", 0.6),
    ...(["tr", "en"] as const).map((l) => ({
      url: `${BASE}${privacyPath(l)}`,
      changeFrequency: "yearly" as const,
      priority: 0.2,
      alternates: { languages: abs({ tr: privacyPath("tr"), en: privacyPath("en"), "x-default": privacyPath("tr") }) },
    })),
    ...work.tr.items.flatMap((w) => pair(`/work/${w.slug}`, 0.8)),
    ...(["tr", "en"] as const).map((l) => ({
      url: `${BASE}${servicePath(l)}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      alternates: { languages: abs({ tr: servicePath("tr"), en: servicePath("en"), "x-default": servicePath("tr") }) },
    })),
    ...(["tr", "en"] as const).map((l) => ({
      url: `${BASE}${guidePath(l)}`,
      ...latest(guides[l].items.map((g) => g.updated)),
      changeFrequency: "weekly" as const,
      priority: 0.7,
      alternates: { languages: abs({ tr: guidePath("tr"), en: guidePath("en"), "x-default": guidePath("tr") }) },
    })),
    ...(["tr", "en"] as const).flatMap((l) =>
      guides[l].items.map((g) => ({
        url: `${BASE}${guidePath(l, g.slug)}`,
        lastModified: new Date(g.updated),
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: { languages: abs(guideAlternates(g.key)) },
      })),
    ),
    ...(["tr", "en"] as const).flatMap((l) =>
      services[l].items.map((s) => ({
        url: `${BASE}${servicePath(l, s.slug)}`,
        ...latest([s.updated]),
        // The brand films watched on this page (video sitemap).
        ...(s.key === FILMS_SERVICE
          ? {
              videos: films(l).map((f) => ({
                title: f.title,
                description: f.description,
                thumbnail_loc: `${BASE}${f.poster}`,
                content_loc: `${BASE}${f.src}`,
                duration: f.seconds,
                publication_date: `${f.published}T12:00:00+03:00`,
                family_friendly: "yes" as const,
              })),
            }
          : {}),
        changeFrequency: "monthly" as const,
        priority: 0.9,
        alternates: { languages: abs(serviceAlternates(s.key)) },
      })),
    ),
  ];
}
