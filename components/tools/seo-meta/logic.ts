import { cleanInput, fill, isStopWord, shuffled, splitList, titleCase, unique, upperFirst, usable, type Lang, type Random, type Slots } from "@/components/tools/social-shared";
import { DESCRIPTIONS, TITLES, type PageType } from "./data";

// Google publishes no character or pixel limit for titles or descriptions:
// both are "truncated ... as needed, typically to fit the device width"
// (Search Central, see the entry's sources). The numbers below are this
// tool's practical guides for warnings, not Google rules.
export const GUIDE = {
  title: { minChars: 30, maxChars: 60, desktopPx: 580 },
  description: { minChars: 70, maxChars: 160, desktopPx: 920, mobilePx: 680 },
} as const;

export type Device = "desktop" | "mobile";
export type Kind = "title" | "description";
export type Warning = "long" | "short" | "noKeyword" | "repeat";
export type SeoInput = { topic: string; keyword: string; secondary: string; brand: string; pageType: PageType; city: string; usps: string };

const lower = (text: string, lang: Lang) => text.toLocaleLowerCase(lang);

function parts(input: SeoInput, lang: Lang) {
  const topic = cleanInput(input.topic, 120);
  const kw = cleanInput(input.keyword, 70) || topic;
  const sec = splitList(input.secondary, 6).filter((s) => lower(s, lang) !== lower(kw, lang));
  const usps = splitList(input.usps, 6);
  return { topic: lower(topic, lang) === lower(kw, lang) ? "" : topic, kw, sec, usps, brand: cleanInput(input.brand, 40), city: cleanInput(input.city, 40) };
}

// Width estimate without a canvas (server render, tests): average advance of
// Arial glyph groups as a share of the font size.
export function approxWidth(text: string, fontPx: number) {
  let em = 0;
  for (const ch of text) {
    if (ch === " ") em += 0.28;
    else if (/[iıjltfI.,:;|!'()[\]]/.test(ch)) em += 0.3;
    else if (/[mwMW@%]/u.test(ch)) em += 0.87;
    else if (/\d/.test(ch)) em += 0.556;
    else if (/\p{Lu}/u.test(ch)) em += 0.69;
    else em += 0.53;
  }
  return Math.round(em * fontPx);
}

// Words used more than once (short joining words ignored).
export function repeatedWords(text: string, lang: Lang, min = 2) {
  const counts = new Map<string, number>();
  for (const raw of text.split(/[^\p{L}\p{N}]+/u)) {
    const word = lower(raw, lang);
    if ([...word].length < 3 || isStopWord(word, lang)) continue;
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return [...counts].filter(([, n]) => n >= min).map(([w]) => w);
}

export function check(kind: Kind, text: string, keyword: string, widthPx: number, device: Device, lang: Lang): Warning[] {
  const out: Warning[] = [];
  const g = GUIDE[kind];
  // Phones wrap a title onto a second line, so only desktop width is checked for titles.
  const maxPx = kind === "title" ? (device === "desktop" ? GUIDE.title.desktopPx : Infinity) : device === "desktop" ? GUIDE.description.desktopPx : GUIDE.description.mobilePx;
  if (text.length > g.maxChars || widthPx > maxPx) out.push("long");
  if (text.length < g.minChars) out.push("short");
  const kw = cleanInput(keyword, 70);
  if (kw && !lower(text, lang).includes(lower(kw, lang))) out.push("noKeyword");
  if (repeatedWords(text, lang, kind === "title" ? 2 : 3).length) out.push("repeat");
  return out;
}

function build(bank: typeof TITLES, input: SeoInput, lang: Lang, random: Random, count: number, kind: Kind) {
  const p = parts(input, lang);
  if (!p.kw) return [];
  const inTitle = (s: string) => (kind === "title" ? titleCase(s, lang) : s);
  const slots: Slots = {
    kw: inTitle(p.kw), topic: kind === "title" ? upperFirst(p.topic, lang) : p.topic, sec: inTitle(p.sec[0] ?? ""), sec2: inTitle(p.sec[1] ?? ""),
    brand: p.brand, city: titleCase(p.city, lang), usp1: kind === "title" ? upperFirst(p.usps[0] ?? "", lang) : (p.usps[0] ?? ""), usp2: p.usps[1] ?? "",
  };
  const own = shuffled(bank[lang][input.pageType].filter((t) => usable(t, slots)), random);
  const general = shuffled(bank[lang].general.filter((t) => usable(t, slots)), random);
  const brandLower = lower(p.brand, lang);
  const made = [...own, ...general].map((t) => {
    const text = fill(t, slots, lang, kind === "title" ? "none" : "sentence");
    // Brand last, once.
    return kind === "title" && p.brand && !lower(text, lang).includes(brandLower) ? `${text} | ${p.brand}` : text;
  });
  return unique(made).slice(0, count);
}

export const buildTitles = (input: SeoInput, lang: Lang, random: Random, count = 8) => build(TITLES, input, lang, random, count, "title");
export const buildDescriptions = (input: SeoInput, lang: Lang, random: Random, count = 8) => build(DESCRIPTIONS, input, lang, random, count, "description");

export const escapeHtml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Ready-to-paste head tags: title, meta description and the Open Graph pair.
export function headHtml(title: string, description: string) {
  if (!title && !description) return "";
  const t = escapeHtml(title);
  const d = escapeHtml(description);
  return [`<title>${t}</title>`, `<meta name="description" content="${d}">`, `<meta property="og:title" content="${t}">`, `<meta property="og:description" content="${d}">`].join("\n");
}

// "https://www.site.com/a/b" → "site.com › a › b", the way a result shows its address.
export function displayUrl(url: string) {
  const clean = url.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/[?#].*$/, "").replace(/\/+$/, "");
  return clean.split("/").filter(Boolean).join(" › ");
}
