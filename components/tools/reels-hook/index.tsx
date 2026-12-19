"use client";

import type { Locale } from "@/lib/i18n";
import { Btn, Chips, CopyButton, Examples, Group, MultiChips, Output, ResultList, ShareButton, TextInput, Workbench, kitText, rng, useSeed, useToolState } from "@/components/tools/kit";
import { langOptions, socialText, useSocialAi, type Lang } from "@/components/tools/social-shared";
import { HOOK_TYPES, VIDEO_TYPES, type HookType, type VideoType } from "./data";
import { PACE, buildHooks, formatHook, type Pace } from "./logic";

// Reels hook generator: a spoken line, its on-screen version and an opening
// shot idea for the first seconds, from rule-based hook structures.

const KEY = "reels-hook";
const PACES = ["slow", "normal", "fast"] as const;

const text = {
  tr: {
    video: "Video", topic: "Konu", topicPh: "telefonla ürün fotoğrafı çekimi", topicHint: "Kısa bir ad öbeği yaz: cümlelere olduğu gibi yerleştirilir.",
    niche: "Alan", nichePh: "e-ticaret", audience: "Kitle", audiencePh: "küçük marka sahipleri", videoType: "Video türü",
    proof: "Kendi iddian ya da sonucun", proofPh: "Bu fotoğrafı yalnızca pencere ışığıyla çektim", proofHint: "Tam bir cümle yaz. Yalnızca senin yazdığın iddia kullanılır; araç iddia ya da rakam uydurmaz.",
    number: "Liste sayısı", numberPh: "3", numberHint: "Sayılı kalıplar yalnızca buraya bir sayı yazarsan kullanılır.",
    hooks: "Kanca türleri", types: "Türler", typesHint: "Hiçbiri seçili değilse hepsi kullanılır.", pace: "Konuşma hızı", result: "Kancalar",
    say: "Söyle", onScreen: "Ekran yazısı", visual: "Açılış görüntüsü", sec: "sn", wordsPerSec: "kelime/sn",
    paceNote: "Süre tahmini: kelime sayısı bölü varsayılan konuşma hızı. Hız bir varsayımdır, ölçüm değildir; kendi temponla sesli okuyup kontrol et.",
    videoTypes: { tutorial: "Eğitim", bts: "Kamera arkası", product: "Ürün", case: "Vaka ve sonuç", opinion: "Görüş" } as Record<VideoType, string>,
    hookTypes: { question: "Soru", bold: "Net iddia", mistake: "Hata ve uyarı", beforeAfter: "Önce ve sonra", list: "Liste", story: "Hikâye başlangıcı", howI: "Nasıl yapıyorum", contrarian: "Karşı görüş" } as Record<HookType, string>,
    paces: { slow: "Yavaş", normal: "Normal", fast: "Hızlı" } as Record<Pace, string>,
  },
  en: {
    video: "Video", topic: "Topic", topicPh: "product photography with a phone", topicHint: "Write a short noun phrase: it is placed into the sentences as typed.",
    niche: "Niche", nichePh: "e-commerce", audience: "Audience", audiencePh: "small brand owners", videoType: "Video type",
    proof: "Your own claim or result", proofPh: "I shot this photo with window light only", proofHint: "Write a full sentence. Only the claim you type is used; the tool never makes up a claim or a figure.",
    number: "List number", numberPh: "3", numberHint: "Numbered structures are used only if you type a number here.",
    hooks: "Hook types", types: "Types", typesHint: "With none selected, all of them are used.", pace: "Speaking pace", result: "Hooks",
    say: "Say", onScreen: "On screen", visual: "Opening shot", sec: "s", wordsPerSec: "words/s",
    paceNote: "Length estimate: word count divided by an assumed speaking rate. The rate is an assumption, not a measurement; read the line aloud at your own pace to check.",
    videoTypes: { tutorial: "Tutorial", bts: "Behind the scenes", product: "Product", case: "Case and result", opinion: "Opinion" } as Record<VideoType, string>,
    hookTypes: { question: "Question", bold: "Bold claim", mistake: "Mistake or warning", beforeAfter: "Before and after", list: "List", story: "Story start", howI: "How I", contrarian: "Contrarian" } as Record<HookType, string>,
    paces: { slow: "Slow", normal: "Normal", fast: "Fast" } as Record<Pace, string>,
  },
} as const;

type State = { topic: string; niche: string; audience: string; proof: string; number: string; videoType: VideoType; types: string[]; pace: Pace; lang: "" | Lang };
const initial: State = { topic: "", niche: "", audience: "", proof: "", number: "", videoType: "tutorial", types: [], pace: "normal", lang: "" };

const examples: Record<Locale, { label: string; value: Partial<State> }[]> = {
  tr: [
    { label: "Telefonla ürün fotoğrafı", value: { topic: "telefonla ürün fotoğrafı çekimi", niche: "e-ticaret", audience: "küçük marka sahipleri", proof: "Bu fotoğrafı yalnızca pencere ışığıyla çektim", number: "3", videoType: "tutorial" } },
    { label: "Kafe açılışı, kamera arkası", value: { topic: "kafe açılış hazırlığı", niche: "yeme içme", audience: "kendi kafesini açmak isteyenler", videoType: "bts" } },
    { label: "Fiyatlandırma, görüş", value: { topic: "serbest çalışan fiyatlandırması", niche: "tasarım", audience: "serbest tasarımcılar", videoType: "opinion", types: ["contrarian", "bold", "question"] } },
  ],
  en: [
    { label: "Phone product photos", value: { topic: "product photography with a phone", niche: "e-commerce", audience: "small brand owners", proof: "I shot this photo with window light only", number: "3", videoType: "tutorial" } },
    { label: "Cafe opening, behind the scenes", value: { topic: "getting a cafe ready to open", niche: "food and drink", audience: "people who want to open their own cafe", videoType: "bts" } },
    { label: "Pricing, opinion", value: { topic: "freelance pricing", niche: "design", audience: "freelance designers", videoType: "opinion", types: ["contrarian", "bold", "question"] } },
  ],
};

export default function ReelsHookTool({ locale }: { locale: Locale }) {
  const t = text[locale];
  const k = kitText[locale];
  const s = socialText[locale];
  const { state, set, replace, reset, shareUrl } = useToolState<State>(KEY, initial);
  const [seed, reroll] = useSeed();
  const ai = useSocialAi(locale);
  const lang: Lang = state.lang || locale;
  // Labels inside the results follow the result language, not the page.
  const labels = { say: text[lang].say, text: text[lang].onScreen, visual: text[lang].visual };
  const hooks = buildHooks(state, lang, rng(seed));
  const items = hooks.map((h) => formatHook(h, labels));
  const metaOf = new Map(hooks.map((h, i) => [items[i], `${t.hookTypes[h.type]} · ~${h.seconds} ${t.sec}`]));

  return (
    <Workbench
      controls={
        <>
          <Examples items={examples[locale]} onPick={(value) => replace({ ...initial, ...value, lang: locale })} locale={locale} />
          <Group title={t.video}>
            <TextInput label={t.topic} value={state.topic} onChange={(topic) => set({ topic })} placeholder={t.topicPh} hint={t.topicHint} maxLength={120} />
            <div className="tk-cols">
              <TextInput label={t.niche} value={state.niche} onChange={(niche) => set({ niche })} placeholder={t.nichePh} optional={k.optional} maxLength={60} />
              <TextInput label={t.audience} value={state.audience} onChange={(audience) => set({ audience })} placeholder={t.audiencePh} optional={k.optional} maxLength={80} />
            </div>
            <Chips label={t.videoType} value={state.videoType} onChange={(v) => v && set({ videoType: v })} options={VIDEO_TYPES.map((value) => ({ value, label: t.videoTypes[value] }))} />
            <TextInput label={t.proof} value={state.proof} onChange={(proof) => set({ proof })} placeholder={t.proofPh} hint={t.proofHint} optional={k.optional} maxLength={140} />
            <TextInput label={t.number} value={state.number} onChange={(number) => set({ number: number.replace(/\D/g, "").slice(0, 3) })} placeholder={t.numberPh} hint={t.numberHint} optional={k.optional} maxLength={3} />
          </Group>
          <Group title={t.hooks}>
            <MultiChips label={t.types} value={state.types as HookType[]} onChange={(types) => set({ types })} options={HOOK_TYPES.map((value) => ({ value, label: t.hookTypes[value] }))} hint={t.typesHint} />
            <Chips label={t.pace} value={state.pace} onChange={(v) => v && set({ pace: v })} options={PACES.map((value) => ({ value, label: `${t.paces[value]} · ${PACE[value]} ${t.wordsPerSec}` }))} />
          </Group>
          <Group title={s.output}>
            <Chips label={s.outLang} value={lang} onChange={(v) => v && set({ lang: v })} options={langOptions(locale)} />
          </Group>
          <p className="tk-local">{s.engine}{ai.can ? ` ${s.aiSends}` : ""}</p>
        </>
      }
      output={
        <Output
          text=""
          locale={locale}
          label={t.result}
          note={items.length > 0 ? t.paceNote : undefined}
          actions={
            <>
              <Btn primary onClick={reroll} disabled={!items.length}>{k.regenerate}</Btn>
              {ai.can && (
                <Btn
                  disabled={ai.busy || !state.topic.trim()}
                  onClick={() => ai.run({ tool: KEY, topic: state.topic, audience: state.audience, tone: state.types.join(", "), language: lang, extra: [`video type: ${state.videoType}`, state.niche && `niche: ${state.niche}`, state.proof && `claim typed by the user: ${state.proof}`].filter(Boolean).join("; ") })}
                >
                  {ai.busy ? s.aiBusy : s.ai}
                </Btn>
              )}
              <CopyButton text={items.join("\n\n")} locale={locale} toolKey={KEY} primary={false} label={s.copyAll} />
              <ShareButton url={shareUrl} title={t.result} locale={locale} toolKey={KEY} />
              <Btn onClick={() => { reset(); ai.clear(); }}>{k.clear}</Btn>
            </>
          }
        >
          <ResultList items={items} locale={locale} toolKey={KEY} meta={(item) => metaOf.get(item) ?? ""} />
          {ai.error && <p className="tk-note" role="status">{ai.error}</p>}
          {ai.lines.length > 0 && (
            <>
              <p className="tk-note" style={{ paddingBottom: "0.6rem" }}><strong>{s.aiLabel}</strong></p>
              <ResultList items={ai.lines} locale={locale} toolKey={KEY} />
            </>
          )}
        </Output>
      }
    />
  );
}
