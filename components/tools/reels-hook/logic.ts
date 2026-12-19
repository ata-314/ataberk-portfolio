import { cleanInput, cleanNumber, fill, shuffled, usable, wordCount, type Lang, type Random, type Slots } from "@/components/tools/social-shared";
import { HOOKS, HOOK_TYPES, VISUALS, type HookType, type VideoType } from "./data";

export type Pace = "slow" | "normal" | "fast";
// Assumed speaking rates in words per second. An assumption the user can
// change, not a measurement: real delivery varies by speaker and language.
export const PACE: Record<Pace, number> = { slow: 2, normal: 2.5, fast: 3 };

export type HookInput = { topic: string; niche: string; audience: string; proof: string; number: string; videoType: VideoType; types: string[]; pace: Pace };
export type Hook = { type: HookType; say: string; text: string; visual: string; seconds: number };

export const spokenSeconds = (line: string, pace: Pace) => Math.round((wordCount(line) / PACE[pace]) * 10) / 10;

// `count` hooks, cycling through the chosen types so a run mixes them.
export function buildHooks(input: HookInput, lang: Lang, random: Random, count = 10): Hook[] {
  const topic = cleanInput(input.topic);
  if (!topic) return [];
  const slots: Slots = { topic, niche: cleanInput(input.niche, 60), aud: cleanInput(input.audience, 80), proof: cleanInput(input.proof, 140), n: cleanNumber(input.number) };
  const chosen = HOOK_TYPES.filter((t) => input.types.includes(t));
  const types = shuffled(chosen.length ? chosen : HOOK_TYPES, random);
  const pools = types.map((type) => ({ type, items: shuffled(HOOKS[lang][type].filter((h) => usable(h.say, slots) && usable(h.text, slots)), random) }));
  const visuals = shuffled(VISUALS[lang][input.videoType], random);
  const out: Hook[] = [];
  for (let round = 0; out.length < count && pools.some((p) => p.items.length > round); round++) {
    for (const pool of pools) {
      const template = pool.items[round];
      if (!template || out.length >= count) continue;
      const say = fill(template.say, slots, lang);
      out.push({ type: pool.type, say, text: fill(template.text, slots, lang), visual: visuals[out.length % visuals.length], seconds: spokenSeconds(say, input.pace) });
    }
  }
  return out;
}

export function formatHook(hook: Hook, labels: { say: string; text: string; visual: string }) {
  return `${labels.say}: ${hook.say}\n${labels.text}: ${hook.text}\n${labels.visual}: ${hook.visual}`;
}
