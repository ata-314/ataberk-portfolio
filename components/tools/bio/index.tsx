"use client";

import type { Locale } from "@/lib/i18n";
import { Btn, Chips, CopyButton, Examples, Group, Output, ResultList, ShareButton, Switch, TextInput, Workbench, kitText, rng, useSeed, useToolState } from "@/components/tools/kit";
import { langOptions, socialText, useSocialAi, type Lang } from "@/components/tools/social-shared";
import { STYLES, type Style } from "./data";
import { BIO_LIMIT, buildBios, buildNameFields, type Layout } from "./logic";

// Instagram bio generator: rule-based bio structures that always fit the
// bio limit, with line-break variants and a version for the name field.

const KEY = "bio";
const LAYOUTS = ["lines", "dot", "pipe"] as const;

const text = {
  tr: {
    profile: "Profil", name: "Ad ya da marka", namePh: "Deniz Kaya", what: "Ne yapıyorsun?", whatPh: "Düğün ve nişan fotoğrafçısı", whatHint: "Kısa bir ad öbeği yaz; cümleye çevrilmez, olduğu gibi kullanılır.",
    who: "Kimin için?", whoPh: "sade tören isteyen çiftler", proof: "Kanıt", proofPh: "2019'dan beri 200'den fazla düğün", proofHint: "Yalnızca senin yazdığın kullanılır; araç rakam, ödül ya da müşteri uydurmaz.",
    location: "Konum", locationPh: "İzmir", cta: "Çağrı ya da bağlantı etiketi", ctaPh: "Tarih sor", keyword: "Ad alanı için anahtar kelime", keywordPh: "Düğün Fotoğrafçısı", keywordHint: "Boş bırakırsan yaptığın iş kullanılır.",
    look: "Görünüm", style: "Stil", layout: "Satır düzeni", emoji: "Sonuçlara emoji ekle", result: "Biyografiler", nameField: "Profil \"ad\" alanı için",
    limitNote: `Instagram biyografisi en fazla ${BIO_LIMIT} karakter olabilir; her sonuç bu sınırın içindedir. Sayaç satır sonlarını da sayar.`,
    styles: { clean: "Sade", playful: "Eğlenceli", professional: "Profesyonel", minimal: "Minimal" } as Record<Style, string>,
    layouts: { lines: "Alt alta", dot: "Tek satır ·", pipe: "Tek satır |" } as Record<Layout, string>,
  },
  en: {
    profile: "Profile", name: "Name or brand", namePh: "Deniz Kaya", what: "What do you do?", whatPh: "Wedding and engagement photographer", whatHint: "Write a short noun phrase; it is used as typed, not turned into a sentence.",
    who: "Who is it for?", whoPh: "couples who want a simple ceremony", proof: "Proof", proofPh: "200+ weddings since 2019", proofHint: "Only what you type is used; the tool never invents a figure, an award or a client.",
    location: "Location", locationPh: "Izmir", cta: "Call to action or link label", ctaPh: "Ask for a date", keyword: "Keyword for the name field", keywordPh: "Wedding Photographer", keywordHint: "Left empty, what you do is used.",
    look: "Look", style: "Style", layout: "Line layout", emoji: "Add emoji to the results", result: "Bios", nameField: "For the profile \"name\" field",
    limitNote: `An Instagram bio can be up to ${BIO_LIMIT} characters; every result stays within it. The counter includes line breaks.`,
    styles: { clean: "Clean", playful: "Playful", professional: "Professional", minimal: "Minimal" } as Record<Style, string>,
    layouts: { lines: "Line breaks", dot: "One line ·", pipe: "One line |" } as Record<Layout, string>,
  },
} as const;

type State = { name: string; what: string; who: string; proof: string; location: string; cta: string; keyword: string; style: Style; emoji: boolean; layout: Layout; lang: "" | Lang };
const initial: State = { name: "", what: "", who: "", proof: "", location: "", cta: "", keyword: "", style: "clean", emoji: false, layout: "lines", lang: "" };

const examples: Record<Locale, { label: string; value: Partial<State> }[]> = {
  tr: [
    { label: "Düğün fotoğrafçısı", value: { name: "Deniz Kaya", what: "Düğün ve nişan fotoğrafçısı", who: "sade tören isteyen çiftler", location: "İzmir", cta: "Tarih sor", keyword: "Düğün Fotoğrafçısı", style: "clean" } },
    { label: "Butik kahve dükkânı", value: { name: "Kavrum", what: "Taze kavrulmuş çekirdek kahve", who: "evde demleyenler", location: "Kadıköy", cta: "Sipariş ver", style: "playful" } },
    { label: "Serbest geliştirici", value: { name: "Ece Arslan", what: "Shopify mağaza geliştirme", who: "büyüyen e-ticaret markaları", cta: "Teklif al", style: "professional" } },
  ],
  en: [
    { label: "Wedding photographer", value: { name: "Deniz Kaya", what: "Wedding and engagement photographer", who: "couples who want a simple ceremony", location: "Izmir", cta: "Ask for a date", keyword: "Wedding Photographer", style: "clean" } },
    { label: "Small coffee roaster", value: { name: "Kavrum", what: "Freshly roasted coffee beans", who: "people who brew at home", location: "Kadıköy", cta: "Order", style: "playful" } },
    { label: "Freelance developer", value: { name: "Ece Arslan", what: "Shopify store development", who: "growing e-commerce brands", cta: "Get a quote", style: "professional" } },
  ],
};

export default function BioTool({ locale }: { locale: Locale }) {
  const t = text[locale];
  const k = kitText[locale];
  const s = socialText[locale];
  const { state, set, replace, reset, shareUrl } = useToolState<State>(KEY, initial);
  const [seed, reroll] = useSeed();
  const ai = useSocialAi(locale);
  const lang: Lang = state.lang || locale;
  const bios = buildBios(state, lang, rng(seed));
  const names = buildNameFields(state);
  const meta = (item: string) => `${item.length} / ${BIO_LIMIT} ${k.chars}`;

  return (
    <Workbench
      controls={
        <>
          <Examples items={examples[locale]} onPick={(value) => replace({ ...initial, ...value, lang: locale })} locale={locale} />
          <Group title={t.profile}>
            <TextInput label={t.what} value={state.what} onChange={(what) => set({ what })} placeholder={t.whatPh} hint={t.whatHint} maxLength={80} />
            <div className="tk-cols">
              <TextInput label={t.name} value={state.name} onChange={(name) => set({ name })} placeholder={t.namePh} optional={k.optional} maxLength={40} />
              <TextInput label={t.location} value={state.location} onChange={(location) => set({ location })} placeholder={t.locationPh} optional={k.optional} maxLength={40} />
            </div>
            <TextInput label={t.who} value={state.who} onChange={(who) => set({ who })} placeholder={t.whoPh} optional={k.optional} maxLength={60} />
            <TextInput label={t.proof} value={state.proof} onChange={(proof) => set({ proof })} placeholder={t.proofPh} hint={t.proofHint} optional={k.optional} maxLength={80} />
            <div className="tk-cols">
              <TextInput label={t.cta} value={state.cta} onChange={(cta) => set({ cta })} placeholder={t.ctaPh} optional={k.optional} maxLength={40} />
              <TextInput label={t.keyword} value={state.keyword} onChange={(keyword) => set({ keyword })} placeholder={t.keywordPh} hint={t.keywordHint} optional={k.optional} maxLength={40} />
            </div>
          </Group>
          <Group title={t.look}>
            <Chips label={t.style} value={state.style} onChange={(v) => v && set({ style: v })} options={STYLES.map((value) => ({ value, label: t.styles[value] }))} />
            <Chips label={t.layout} value={state.layout} onChange={(v) => v && set({ layout: v })} options={LAYOUTS.map((value) => ({ value, label: t.layouts[value] }))} />
            <Switch label={t.emoji} checked={state.emoji} onChange={(emoji) => set({ emoji })} />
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
          note={bios.length > 0 ? `${t.limitNote}${bios.length < 8 ? ` ${s.more}` : ""}` : undefined}
          actions={
            <>
              <Btn primary onClick={reroll} disabled={!bios.length}>{k.regenerate}</Btn>
              {ai.can && (
                <Btn
                  disabled={ai.busy || !state.what.trim()}
                  onClick={() => ai.run({ tool: KEY, topic: state.what, audience: state.who, tone: t.styles[state.style], language: lang, extra: [state.name && `name: ${state.name}`, state.proof && `proof typed by the user: ${state.proof}`, state.location && `location: ${state.location}`, state.cta && `call to action: ${state.cta}`, `emoji: ${state.emoji ? "allowed" : "none"}`].filter(Boolean).join("; ") })}
                >
                  {ai.busy ? s.aiBusy : s.ai}
                </Btn>
              )}
              <CopyButton text={bios.join("\n\n")} locale={locale} toolKey={KEY} primary={false} label={s.copyAll} />
              <ShareButton url={shareUrl} title={t.result} locale={locale} toolKey={KEY} />
              <Btn onClick={() => { reset(); ai.clear(); }}>{k.clear}</Btn>
            </>
          }
        >
          <ResultList items={bios} locale={locale} toolKey={KEY} meta={meta} />
          {names.length > 0 && (
            <>
              <p className="tk-note" style={{ paddingBottom: "0.6rem" }}><strong>{t.nameField}</strong></p>
              <ResultList items={names} locale={locale} toolKey={KEY} meta={(item) => `${item.length} ${k.chars}`} />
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
