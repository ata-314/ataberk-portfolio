import { cleanInput, cleanNumber, fill, shuffled, titleCase, unique, usable, type Lang, type Random, type Slots } from "@/components/tools/social-shared";
import { LEVEL_WORDS, THUMBS, TITLES, type Format, type Level } from "./data";

// YouTube Help: "Video titles have a character limit of 100 characters"
// (see the entry's sources). How much of a title is shown differs by surface,
// so the "may be cut" flag works from a target the user chooses.
export const TITLE_LIMIT = 100;
export const TARGET_MIN = 40;
export const TARGET_DEFAULT = 60;

export type TitleInput = { topic: string; keyword: string; compare: string; number: string; format: Format; level: Level };
export type TitleCheck = { chars: number; overLimit: boolean; overTarget: boolean };

export const checkTitle = (title: string, target: number): TitleCheck => ({ chars: title.length, overLimit: title.length > TITLE_LIMIT, overTarget: title.length > target });

function slotsOf(input: TitleInput, lang: Lang): Slots {
  const topic = titleCase(cleanInput(input.topic, 90), lang);
  const keyword = titleCase(cleanInput(input.keyword, 60), lang);
  const same = topic.toLocaleLowerCase(lang) === keyword.toLocaleLowerCase(lang);
  return {
    k: keyword || topic,
    topic: keyword && !same ? topic : "",
    b: titleCase(cleanInput(input.compare, 60), lang),
    n: cleanNumber(input.number),
    level: input.level === "all" ? "" : LEVEL_WORDS[lang][input.level],
  };
}

// `count` titles: patterns of the chosen format first (those that use the
// level or the topic lead, so those fields visibly matter), topped up from
// the general patterns. Titles over YouTube's limit are dropped.
export function buildTitles(input: TitleInput, lang: Lang, random: Random, count = 12): string[] {
  const slots = slotsOf(input, lang);
  if (!slots.k) return [];
  const own = shuffled(TITLES[lang][input.format].filter((t) => usable(t, slots)), random);
  const rich = own.filter((t) => /\{(level|topic|b|n)\}/.test(t));
  const plain = own.filter((t) => !rich.includes(t));
  const general = shuffled(TITLES[lang].general.filter((t) => usable(t, slots)), random);
  const ordered = [...rich.slice(0, 4), ...plain, ...rich.slice(4), ...general];
  return unique(ordered.map((t) => fill(t, slots, lang, "none")).filter((t) => t.length <= TITLE_LIMIT)).slice(0, count);
}

export function buildThumbs(input: TitleInput, lang: Lang, random: Random, count = 3): string[] {
  const slots = slotsOf(input, lang);
  if (!slots.k) return [];
  return shuffled(THUMBS[lang][input.format].filter((t) => usable(t, slots)), random).slice(0, count).map((t) => fill(t, slots, lang, "none"));
}
