import type { Locale } from "@/lib/i18n";
import { BASE_URL } from "@/lib/url";
import { stripFilms, stripFilmSrc } from "@/content/strip";

// The strip's AI brand films as watchable pieces of their own, for the AI
// artist service page and its VideoObject data. All produced by Ataberk Soylu
// (confirmed by the owner 2026-12-07). Durations are measured from the files
// (ffprobe); `published` is the day each film first went onto this site (git).
const meta: Record<string, { seconds: number; published: string }> = {
  "piyes-levent": { seconds: 61, published: "2026-10-24" },
  "elega-gunesli": { seconds: 28, published: "2026-10-24" },
  "eska-edition": { seconds: 53, published: "2026-10-24" },
  "en-bostanci": { seconds: 38, published: "2026-10-24" },
  "aydur-nezih-park": { seconds: 44, published: "2026-12-07" },
  kaia: { seconds: 46, published: "2026-12-07" },
  "ala-cekmekoy-nefes": { seconds: 51, published: "2026-12-07" },
  "aydur-arkent": { seconds: 43, published: "2026-12-07" },
  "regnum-riva": { seconds: 54, published: "2026-12-07" },
  "mab-maslak": { seconds: 48, published: "2026-12-07" },
  "the-lock": { seconds: 37, published: "2026-12-07" },
  motim: { seconds: 44, published: "2026-12-07" },
  "ala-cekmekoy": { seconds: 44, published: "2026-12-07" },
  bexpres: { seconds: 39, published: "2026-12-07" },
  "ucay-360": { seconds: 40, published: "2026-12-07" },
  "sega-atakent": { seconds: 14, published: "2026-12-07" },
  bayraktar: { seconds: 20, published: "2026-12-07" },
  "sega-metropark": { seconds: 23, published: "2026-12-07" },
  "ala-cekmekoy-eylul": { seconds: 23, published: "2026-12-07" },
  "intaya-inox": { seconds: 15, published: "2026-12-07" },
  "sega-yapi": { seconds: 13, published: "2026-12-07" },
};

export type Film = { slug: string; title: string; seconds: number; published: string; src: string; poster: string; description: string };

const describe = (title: string, locale: Locale) =>
  locale === "tr"
    ? `${title} için Ataberk Soylu'nun ürettiği, yapay zekâ destekli dikey tanıtım filmi (720×1280, sesli).`
    : `A vertical AI-assisted brand film for ${title}, produced by Ataberk Soylu (720×1280, with sound).`;

export function films(locale: Locale): Film[] {
  return stripFilms
    .filter((f) => meta[f.slug])
    .map((f) => ({
      slug: f.slug,
      title: f.title,
      ...meta[f.slug],
      src: stripFilmSrc(f.slug),
      poster: `/strip/${f.slug}-1.jpg`,
      description: describe(f.title, locale),
    }));
}

// The service page that holds the films (key of content/services.ts).
export const FILMS_SERVICE = "ai-art";

export const filmClock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export const filmLd = (f: Film, pageUrl: string, personId: string) => ({
  "@type": "VideoObject",
  "@id": `${pageUrl}#film-${f.slug}`,
  name: f.title,
  description: f.description,
  thumbnailUrl: `${BASE_URL}${f.poster}`,
  contentUrl: `${BASE_URL}${f.src}`,
  uploadDate: `${f.published}T12:00:00+03:00`,
  duration: `PT${f.seconds}S`,
  width: 720,
  height: 1280,
  creator: { "@id": personId },
  isFamilyFriendly: true,
});
