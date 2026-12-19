"use client";

import type { Locale } from "@/lib/i18n";
import { Btn, Chips, CopyButton, Examples, Group, Output, ResultList, Select, ShareButton, Slider, Switch, TextArea, TextInput, Workbench, kitText, rng, useSeed, useToolState } from "@/components/tools/kit";
import { langOptions, socialText, useSocialAi, type Lang } from "@/components/tools/social-shared";
import { CTAS, GOALS, LENGTHS, POST_TYPES, TONES, type Cta, type Goal, type Length, type PostType, type Tone } from "./data";
import { CAPTION_LIMIT, HASHTAG_LIMIT, buildCaptions, firstLine, hashtagsOf } from "./logic";

// Instagram caption generator: rule-based caption structures filled with the
// user's own topic, audience and keywords. Optional model-backed mode.

const KEY = "caption";

const text = {
  tr: {
    post: "Gönderi", topic: "Gönderi ne hakkında?", topicPh: "ev yapımı ekşi maya ekmek", topicHint: "Kısa bir ad öbeği yaz: konu cümlenin içine olduğu gibi yerleştirilir.",
    detail: "Söylemek istediğin tek şey", detailPh: "Hamuru bir gece buzdolabında bekletmek kabuğu belirgin biçimde değiştiriyor.", detailHint: "Kendi cümlen, yazdığın gibi eklenir.",
    audience: "Kitle", audiencePh: "evde ekmek yapmaya yeni başlayanlar", type: "Gönderi türü", goal: "Hedef", tone: "Ton", cta: "Harekete çağrı", length: "Uzunluk",
    tags: "Etiketler", keywords: "Anahtar kelimeler", keywordsPh: "ekşi maya, ev ekmeği, fermantasyon", keywordsHint: "Virgülle ayır. Etiketler yalnızca bunlardan ve konu sözcüklerinden üretilir.",
    hashtags: "Etiket ekle", count: "Etiket sayısı", ascii: "Türkçe karakterleri sadeleştir (ş → s)", result: "Açıklamalar",
    types: { reel: "Reels", carousel: "Kaydırmalı", single: "Tek görsel", story: "Hikâye paylaşımı" } as Record<PostType, string>,
    goals: { reach: "Erişim", saves: "Kaydetme", comments: "Yorum", clicks: "Tıklama", sales: "Satış" } as Record<Goal, string>,
    tones: { friendly: "Samimi", professional: "Profesyonel", playful: "Eğlenceli", bold: "Net", calm: "Sakin" } as Record<Tone, string>,
    ctas: { auto: "Hedefe göre", comment: "Yorum", save: "Kaydet", share: "Paylaş", link: "Profildeki bağlantı", dm: "Mesaj", follow: "Takip", none: "Yok" } as Record<Cta, string>,
    lengths: { short: "Kısa", medium: "Orta", long: "Uzun" } as Record<Length, string>,
    first: "İlk satır", firstNote: "\"devamı\" bağlantısından önce görünen kısım ilk satırdır; nerede kesildiği cihaza göre değişir.",
    limit: `Sınırlar Meta'nın Instagram API belgesindeki açıklama alanına göredir: en fazla ${CAPTION_LIMIT} karakter ve ${HASHTAG_LIMIT} etiket.`,
    tagWord: "etiket", noTags: "Etiketler yalnızca senin sözcüklerinden üretilir; popüler etiket ya da erişim tahmini eklenmez.",
  },
  en: {
    post: "Post", topic: "What is the post about?", topicPh: "homemade sourdough bread", topicHint: "Write a short noun phrase: it is placed into the sentences as typed.",
    detail: "The one thing you want to say", detailPh: "Resting the dough in the fridge overnight changes the crust noticeably.", detailHint: "Your own sentence, added as you typed it.",
    audience: "Audience", audiencePh: "people new to baking at home", type: "Post type", goal: "Goal", tone: "Tone", cta: "Call to action", length: "Length",
    tags: "Hashtags", keywords: "Keywords", keywordsPh: "sourdough, home baking, fermentation", keywordsHint: "Separate with commas. Hashtags are built only from these and from the words of your topic.",
    hashtags: "Add hashtags", count: "Number of hashtags", ascii: "Simplify Turkish characters (ş → s)", result: "Captions",
    types: { reel: "Reel", carousel: "Carousel", single: "Single image", story: "Story repost" } as Record<PostType, string>,
    goals: { reach: "Reach", saves: "Saves", comments: "Comments", clicks: "Clicks", sales: "Sales" } as Record<Goal, string>,
    tones: { friendly: "Friendly", professional: "Professional", playful: "Playful", bold: "Direct", calm: "Calm" } as Record<Tone, string>,
    ctas: { auto: "Match the goal", comment: "Comment", save: "Save", share: "Share", link: "Link in bio", dm: "Message", follow: "Follow", none: "None" } as Record<Cta, string>,
    lengths: { short: "Short", medium: "Medium", long: "Long" } as Record<Length, string>,
    first: "First line", firstNote: "The first line is what shows before \"more\"; where it is cut depends on the device.",
    limit: `Limits follow the caption field in Meta's Instagram API reference: up to ${CAPTION_LIMIT} characters and ${HASHTAG_LIMIT} hashtags.`,
    tagWord: "hashtags", noTags: "Hashtags are built only from your own words; no popular tags or reach estimates are added.",
  },
} as const;

type State = {
  topic: string; detail: string; audience: string; keywords: string; postType: PostType; goal: Goal; tone: Tone; cta: Cta; length: Length;
  hashtags: boolean; hashtagCount: number; ascii: boolean; lang: "" | Lang;
};
const initial: State = {
  topic: "", detail: "", audience: "", keywords: "", postType: "reel", goal: "saves", tone: "friendly", cta: "auto", length: "medium",
  hashtags: true, hashtagCount: 8, ascii: false, lang: "",
};

const examples: Record<Locale, { label: string; value: Partial<State> }[]> = {
  tr: [
    { label: "Ekşi maya ekmek, Reels", value: { topic: "ev yapımı ekşi maya ekmek", detail: "Hamuru bir gece buzdolabında bekletmek kabuğu belirgin biçimde değiştiriyor.", audience: "evde ekmek yapmaya yeni başlayanlar", keywords: "ekşi maya, ev ekmeği, fermantasyon", postType: "reel", goal: "saves", tone: "friendly" } },
    { label: "Logo yenileme, kaydırmalı", value: { topic: "logo yenileme süreci", audience: "küçük işletme sahipleri", keywords: "logo tasarım, marka kimliği", postType: "carousel", goal: "comments", tone: "professional", length: "long" } },
    { label: "Yeni koleksiyon, satış", value: { topic: "sonbahar seramik koleksiyonu", detail: "Her parça elde şekillendirildi.", keywords: "seramik, el yapımı, kupa", postType: "single", goal: "sales", tone: "calm", cta: "link" } },
  ],
  en: [
    { label: "Sourdough bread, Reel", value: { topic: "homemade sourdough bread", detail: "Resting the dough in the fridge overnight changes the crust noticeably.", audience: "people new to baking at home", keywords: "sourdough, home baking, fermentation", postType: "reel", goal: "saves", tone: "friendly" } },
    { label: "Logo refresh, carousel", value: { topic: "a logo refresh process", audience: "small business owners", keywords: "logo design, brand identity", postType: "carousel", goal: "comments", tone: "professional", length: "long" } },
    { label: "New collection, sales", value: { topic: "the autumn ceramics collection", detail: "Every piece is shaped by hand.", keywords: "ceramics, handmade, mugs", postType: "single", goal: "sales", tone: "calm", cta: "link" } },
  ],
};

const opts = <V extends string>(values: readonly V[], labels: Record<V, string>) => values.map((value) => ({ value, label: labels[value] }));

export default function CaptionTool({ locale }: { locale: Locale }) {
  const t = text[locale];
  const k = kitText[locale];
  const s = socialText[locale];
  const { state, set, replace, reset, shareUrl } = useToolState<State>(KEY, initial);
  const [seed, reroll] = useSeed();
  const ai = useSocialAi(locale);
  const lang: Lang = state.lang || locale;
  const items = buildCaptions(state, lang, rng(seed));
  const meta = (item: string) => `${item.length} / ${CAPTION_LIMIT} ${k.chars} · ${hashtagsOf(item).length} / ${HASHTAG_LIMIT} ${t.tagWord} · ${t.first}: ${firstLine(item).length}`;

  return (
    <Workbench
      controls={
        <>
          <Examples items={examples[locale]} onPick={(value) => replace({ ...initial, ...value, lang: locale })} locale={locale} />
          <Group title={t.post}>
            <TextInput label={t.topic} value={state.topic} onChange={(topic) => set({ topic })} placeholder={t.topicPh} hint={t.topicHint} maxLength={120} />
            <TextArea label={t.detail} value={state.detail} onChange={(detail) => set({ detail })} placeholder={t.detailPh} hint={t.detailHint} optional={k.optional} maxLength={600} rows={2} />
            <TextInput label={t.audience} value={state.audience} onChange={(audience) => set({ audience })} placeholder={t.audiencePh} optional={k.optional} maxLength={80} />
            <Chips label={t.type} value={state.postType} onChange={(v) => v && set({ postType: v })} options={opts(POST_TYPES, t.types)} />
            <Chips label={t.goal} value={state.goal} onChange={(v) => v && set({ goal: v })} options={opts(GOALS, t.goals)} />
            <Chips label={t.tone} value={state.tone} onChange={(v) => v && set({ tone: v })} options={opts(TONES, t.tones)} />
            <div className="tk-cols">
              <Select label={t.cta} value={state.cta} onChange={(cta) => set({ cta })} options={opts(CTAS, t.ctas)} />
              <Chips label={t.length} value={state.length} onChange={(v) => v && set({ length: v })} options={opts(LENGTHS, t.lengths)} />
            </div>
          </Group>
          <Group title={t.tags} hint={t.noTags}>
            <Switch label={t.hashtags} checked={state.hashtags} onChange={(hashtags) => set({ hashtags })} />
            {state.hashtags && (
              <>
                <TextInput label={t.keywords} value={state.keywords} onChange={(keywords) => set({ keywords })} placeholder={t.keywordsPh} hint={t.keywordsHint} optional={k.optional} maxLength={300} />
                <Slider label={t.count} value={state.hashtagCount} onChange={(hashtagCount) => set({ hashtagCount })} min={1} max={HASHTAG_LIMIT} />
                <Switch label={t.ascii} checked={state.ascii} onChange={(ascii) => set({ ascii })} />
              </>
            )}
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
          note={
            items.length > 0 ? (
              <>
                <strong>{t.first}:</strong> {firstLine(items[0])}
                <br />
                {t.firstNote} {t.limit}
              </>
            ) : undefined
          }
          actions={
            <>
              <Btn primary onClick={reroll} disabled={!items.length}>{k.regenerate}</Btn>
              {ai.can && (
                <Btn
                  disabled={ai.busy || !state.topic.trim()}
                  onClick={() => ai.run({ tool: KEY, topic: state.topic, audience: state.audience, tone: t.tones[state.tone], language: lang, extra: [`post type: ${state.postType}`, `goal: ${state.goal}`, `length: ${state.length}`, state.detail && `key point: ${state.detail}`].filter(Boolean).join("; ") })}
                >
                  {ai.busy ? s.aiBusy : s.ai}
                </Btn>
              )}
              <CopyButton text={items.join("\n\n---\n\n")} locale={locale} toolKey={KEY} primary={false} label={s.copyAll} />
              <ShareButton url={shareUrl} title={t.result} locale={locale} toolKey={KEY} />
              <Btn onClick={() => { reset(); ai.clear(); }}>{k.clear}</Btn>
            </>
          }
        >
          <ResultList items={items} locale={locale} toolKey={KEY} meta={meta} />
          {ai.error && <p className="tk-note" role="status">{ai.error}</p>}
          {ai.lines.length > 0 && (
            <>
              <p className="tk-note" style={{ paddingBottom: "0.6rem" }}><strong>{s.aiLabel}</strong></p>
              <ResultList items={ai.lines} locale={locale} toolKey={KEY} meta={(item) => `${item.length} / ${CAPTION_LIMIT} ${k.chars}`} />
            </>
          )}
        </Output>
      }
    />
  );
}
