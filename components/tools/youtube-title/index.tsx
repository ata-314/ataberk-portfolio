"use client";

import type { Locale } from "@/lib/i18n";
import { Btn, Chips, CopyButton, Examples, Group, Output, ResultList, ShareButton, Slider, TextInput, Workbench, kitText, rng, useSeed, useToolState } from "@/components/tools/kit";
import { langOptions, socialText, useSocialAi, type Lang } from "@/components/tools/social-shared";
import { FORMATS, LEVELS, type Format, type Level } from "./data";
import { TARGET_DEFAULT, TARGET_MIN, TITLE_LIMIT, buildThumbs, buildTitles, checkTitle } from "./logic";

// YouTube title generator: rule-based title patterns by video format, with
// character counts against YouTube's limit and a target length you choose.

const KEY = "youtube-title";

const text = {
  tr: {
    video: "Video", topic: "Video konusu", topicPh: "evde filtre kahve demleme", topicHint: "Kısa bir ad öbeği yaz: başlığa olduğu gibi yerleştirilir.",
    keyword: "Ana anahtar kelime", keywordPh: "filtre kahve", keywordHint: "Girersen başlıkların başına bu gelir.", format: "Format", level: "Kitle seviyesi",
    compare: "Neyle karşılaştırılıyor?", comparePh: "french press", number: "Sayı", numberPh: "5", numberHint: "Sayılı başlıklar yalnızca buraya bir sayı yazarsan üretilir.",
    length: "Uzunluk", target: "Hedef uzunluk", targetHint: `YouTube başlığı en fazla ${TITLE_LIMIT} karakter olabilir. Başlığın ne kadarının göründüğü yüzeye göre değişir (arama, ana sayfa, telefon, TV); bu yüzden hedefi sen seçersin.`,
    result: "Başlıklar", thumbs: "Küçük resim yazısı fikirleri", over: "hedefi aşıyor, kısalabilir", ok: "hedef içinde",
    formats: { tutorial: "Eğitim", review: "İnceleme", vlog: "Vlog", case: "Vaka çalışması", comparison: "Karşılaştırma", list: "Liste", short: "Shorts" } as Record<Format, string>,
    levels: { all: "Herkes", beginner: "Başlangıç", intermediate: "Orta", advanced: "İleri" } as Record<Level, string>,
  },
  en: {
    video: "Video", topic: "Video topic", topicPh: "brewing filter coffee at home", topicHint: "Write a short noun phrase: it is placed into the title as typed.",
    keyword: "Main keyword", keywordPh: "filter coffee", keywordHint: "If you enter one, titles lead with it.", format: "Format", level: "Audience level",
    compare: "Compared with what?", comparePh: "french press", number: "Number", numberPh: "5", numberHint: "Numbered titles are only made if you type a number here.",
    length: "Length", target: "Target length", targetHint: `A YouTube title can be up to ${TITLE_LIMIT} characters. How much of it is shown varies by surface (search, home, phone, TV), so you choose the target.`,
    result: "Titles", thumbs: "Thumbnail text ideas", over: "over your target, may be cut", ok: "within target",
    formats: { tutorial: "Tutorial", review: "Review", vlog: "Vlog", case: "Case study", comparison: "Comparison", list: "List", short: "Short" } as Record<Format, string>,
    levels: { all: "Everyone", beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" } as Record<Level, string>,
  },
} as const;

type State = { topic: string; keyword: string; compare: string; number: string; format: Format; level: Level; target: number; lang: "" | Lang };
const initial: State = { topic: "", keyword: "", compare: "", number: "", format: "tutorial", level: "all", target: TARGET_DEFAULT, lang: "" };

const examples: Record<Locale, { label: string; value: Partial<State> }[]> = {
  tr: [
    { label: "Filtre kahve, eğitim", value: { topic: "evde filtre kahve demleme", keyword: "filtre kahve", format: "tutorial", level: "beginner" } },
    { label: "V60 ve french press", value: { topic: "V60", compare: "french press", format: "comparison" } },
    { label: "Video kurgu, liste", value: { topic: "telefonla video kurgu", keyword: "video kurgu", number: "7", format: "list" } },
  ],
  en: [
    { label: "Filter coffee, tutorial", value: { topic: "brewing filter coffee at home", keyword: "filter coffee", format: "tutorial", level: "beginner" } },
    { label: "V60 vs French press", value: { topic: "V60", compare: "French press", format: "comparison" } },
    { label: "Video editing, list", value: { topic: "video editing on a phone", keyword: "video editing", number: "7", format: "list" } },
  ],
};

export default function YoutubeTitleTool({ locale }: { locale: Locale }) {
  const t = text[locale];
  const k = kitText[locale];
  const s = socialText[locale];
  const { state, set, replace, reset, shareUrl } = useToolState<State>(KEY, initial);
  const [seed, reroll] = useSeed();
  const ai = useSocialAi(locale);
  const lang: Lang = state.lang || locale;
  const target = Math.min(TITLE_LIMIT, Math.max(TARGET_MIN, state.target || TARGET_DEFAULT));
  const titles = buildTitles(state, lang, rng(seed));
  const thumbs = buildThumbs(state, lang, rng(seed + 7919));
  const meta = (item: string) => {
    const c = checkTitle(item, target);
    return `${c.chars} / ${TITLE_LIMIT} ${k.chars} · ${c.overTarget ? t.over : t.ok}`;
  };

  return (
    <Workbench
      controls={
        <>
          <Examples items={examples[locale]} onPick={(value) => replace({ ...initial, ...value, lang: locale })} locale={locale} />
          <Group title={t.video}>
            <TextInput label={t.topic} value={state.topic} onChange={(topic) => set({ topic })} placeholder={t.topicPh} hint={t.topicHint} maxLength={90} />
            <TextInput label={t.keyword} value={state.keyword} onChange={(keyword) => set({ keyword })} placeholder={t.keywordPh} hint={t.keywordHint} optional={k.optional} maxLength={60} />
            <Chips label={t.format} value={state.format} onChange={(v) => v && set({ format: v })} options={FORMATS.map((value) => ({ value, label: t.formats[value] }))} />
            <Chips label={t.level} value={state.level} onChange={(v) => v && set({ level: v })} options={LEVELS.map((value) => ({ value, label: t.levels[value] }))} />
            <div className="tk-cols">
              {state.format === "comparison" && <TextInput label={t.compare} value={state.compare} onChange={(compare) => set({ compare })} placeholder={t.comparePh} optional={k.optional} maxLength={60} />}
              <TextInput label={t.number} value={state.number} onChange={(number) => set({ number: number.replace(/\D/g, "").slice(0, 3) })} placeholder={t.numberPh} hint={t.numberHint} optional={k.optional} maxLength={3} />
            </div>
          </Group>
          <Group title={t.length}>
            <Slider label={t.target} value={target} onChange={(v) => set({ target: v })} min={TARGET_MIN} max={TITLE_LIMIT} step={5} hint={t.targetHint} />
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
          actions={
            <>
              <Btn primary onClick={reroll} disabled={!titles.length}>{k.regenerate}</Btn>
              {ai.can && (
                <Btn
                  disabled={ai.busy || !state.topic.trim()}
                  onClick={() => ai.run({ tool: KEY, topic: state.topic, audience: state.level === "all" ? "" : `${state.level} level`, tone: "", language: lang, extra: [`format: ${state.format}`, state.keyword && `main keyword: ${state.keyword}`, state.compare && `compared with: ${state.compare}`, state.number && `number: ${state.number}`].filter(Boolean).join("; ") })}
                >
                  {ai.busy ? s.aiBusy : s.ai}
                </Btn>
              )}
              <CopyButton text={titles.join("\n")} locale={locale} toolKey={KEY} primary={false} label={s.copyAll} />
              <ShareButton url={shareUrl} title={t.result} locale={locale} toolKey={KEY} />
              <Btn onClick={() => { reset(); ai.clear(); }}>{k.clear}</Btn>
            </>
          }
        >
          <ResultList items={titles} locale={locale} toolKey={KEY} meta={meta} />
          {thumbs.length > 0 && (
            <>
              <p className="tk-note" style={{ paddingBottom: "0.6rem" }}><strong>{t.thumbs}</strong></p>
              <ResultList items={thumbs} locale={locale} toolKey={KEY} meta={(item) => `${item.split(" ").length} ${k.words}`} />
            </>
          )}
          {ai.error && <p className="tk-note" role="status">{ai.error}</p>}
          {ai.lines.length > 0 && (
            <>
              <p className="tk-note" style={{ paddingBottom: "0.6rem" }}><strong>{s.aiLabel}</strong></p>
              <ResultList items={ai.lines} locale={locale} toolKey={KEY} meta={meta} />
            </>
          )}
        </Output>
      }
    />
  );
}
