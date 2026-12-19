"use client";

import type { Locale } from "@/lib/i18n";
import { videoModels } from "@/content/hub/video-models";
import { Btn, Chips, CopyButton, DownloadButton, Examples, Group, MultiChips, NumberInput, Output, ShareButton, Slider, Switch, Tabs, TextInput, Workbench, kitText, useToolState } from "@/components/tools/kit";
import { fmt, generation, scope, sensitivity, type Basis, type Line, type ScopeInput } from "./logic";
import { QuoteButton } from "./quote";
import "./style.css";

// AI video production calculator: generation cost from the user's own rate,
// and a production scope in relative effort. No price is built in.

const KEY = "video-cost";

const text = {
  tr: {
    film: "Film", length: "Bitmiş film süresi", sec: "sn", shotMode: "Plan sayısını nasıl vereceksin?", byCount: "Plan sayısı", byAverage: "Ortalama plan süresi", shots: "Plan sayısı", avgShot: "Ortalama plan süresi",
    gen: "Üretim", clip: "Bir üretimin verdiği klip süresi", clipHint: "Kullandığın modelin tek üretimde verdiği süre. Plan bundan uzunsa birden fazla klip uç uca eklenir.",
    takes: "Kullanılan klip başına üretim", takesHint: "Yapay zekâ videosunda her üretim kullanılabilir çıkmaz: hareket bozulur, ayrıntı kayar ya da model promptu tam izlemez. Bu yüzden kullanacağın her klip için birkaç deneme gerekir. Bu oranı kendi deneyimine göre ayarla; buradaki değer yalnızca bir başlangıç.",
    resolution: "Çözünürlük", resolutionHint: "Çoğu platformda birim maliyet çözünürlüğe göre değişir. Aşağıya, seçtiğin çözünürlüğün birim maliyetini yaz.",
    rate: "Senin birim maliyetin", basis: "Birim", perGen: "Üretim başına", perSec: "Üretilen saniye başına", rateValue: "Maliyet", unit: "Para birimi ya da kredi", unitHint: "Serbest metin: kredi, USD, TL…",
    rateHint: "Bu araç fiyat bilmez. Kullandığın platformun güncel fiyat sayfasından kendi planına göre birim maliyeti bul ve buraya yaz.",
    pricing: "Resmî fiyat sayfaları", pricingNone: "Model verisi henüz eklenmedi; birim maliyeti kullandığın platformun kendi fiyat sayfasından al.", pricingNote: "Fiyatlar sık değişir; bu yüzden burada kopyalanmaz, yalnızca bağlantısı verilir.",
    scope: "Yapım kapsamı", concept: "Fikir ve senaryo", conceptReady: "Hazır", conceptOutline: "Taslak var", conceptNone: "Sıfırdan", sources: "Hazırlanacak kaynak malzeme", renders: "Renderlar", photos: "Ürün fotoğrafları", logo: "Logo", footage: "Gerçek çekim",
    sourcesHint: "Yalnızca hazırlanması ya da düzenlenmesi gerekenleri seç.", sound: "Ses tasarımı", music: "Müzik", musicNone: "Yok", musicLibrary: "Lisanslı kütüphane", musicCustom: "Özel beste", voice: "Seslendirme",
    revisions: "Revizyon turu", ratios: "Teslim edilecek en-boy oranı sayısı", languages: "Dil sayısı",
    tabs: "Sonuç bölümü", tabGen: "Üretim maliyeti", tabScope: "Yapım kapsamı", tabSummary: "Proje özeti",
    totalGen: "Toplam üretim", totalSec: "Üretilen toplam süre", totalCost: "Toplam üretim maliyeti", perSecond: "Bitmiş saniye başına", keepers: "Gereken kullanılabilir klip", unused: "Filme girmeyen üretim payı",
    enterRate: "Birim maliyetini yaz", sens: "Oran değişince", sensNote: "Aynı film, kullanılan klip başına farklı üretim sayılarıyla. İşaretli satır senin değerin.", colTakes: "Klip başına", colGen: "Üretim", colSec: "Saniye", colCost: "Maliyet",
    effort: "İş yükü dağılımı", effortNote: "Para değil, göreli iş yükü: her satır toplamın yüzdesi olarak gösterilir. Ağırlıklar bu aracın açık varsayımlarıdır, ölçüm değildir.",
    arithmetic: "Bu bir fiyat listesi değil: yalnızca senin girdiğin sayılarla yapılan aritmetik. Üretim maliyeti, yapımın tamamı değildir; fikir, kurgu, ses ve revizyon ayrıca emektir.",
    lines: {
      concept: ["Fikir ve senaryo", "Fikir ne kadar hazırsa o kadar azalır; film uzadıkça artar."],
      storyboard: ["Storyboard ve plan listesi", "Plan sayısıyla büyür."],
      sources: ["Kaynak malzeme hazırlığı", "Hazırlanacak her malzeme türü (render, ürün fotoğrafı, logo, çekim) ekler."],
      generation: ["Üretim ve seçim", "Plan sayısı ve klip başına üretim oranıyla büyür: her deneme izlenip elenir."],
      edit: ["Kurgu", "Plan sayısı ve film süresiyle büyür."],
      sound: ["Ses tasarımı", "Film süresiyle büyür; kapalıysa sıfırdır."],
      music: ["Müzik", "Kütüphane müziğinde iş azdır, özel bestede artar. Lisans ayrı bir kalemdir: kullanım alanını ve süresini ayrıca kontrol et."],
      colour: ["Renk ve son işlem", "Film süresiyle büyür; 4K teslim, yükseltme ve kontrol ekler."],
      revisions: ["Revizyonlar", "Her tur, üretim, kurgu ve renk işinin bir bölümünü yeniden açar."],
      versions: ["Oran sürümleri", "Her ek en-boy oranı kurgu ve son işlemin bir bölümünü tekrarlar."],
      voice: ["Seslendirme", "Film süresiyle büyür; kapalıysa sıfırdır."],
      languages: ["Diller", "Her ek dil altyazı ve ekran yazısı, seslendirme varsa yeni kayıt ekler."],
    },
    sTitle: "AI video proje kapsamı", sFilm: "Film", sGen: "Üretim (kendi girdiğim sayılarla)", sScope: "Yapım kapsamı (göreli iş yükü payları)", sNote: "Not: Bu özet bir fiyat teklifi değildir; kapsamı tarif eder.",
    sLength: "Bitmiş süre", sShots: "Plan", sAvg: "ort.", sClip: "Klip süresi", sTakes: "Klip başına üretim", sRes: "Çözünürlük", sRatios: "Oran sayısı", sLang: "Dil sayısı", sRev: "Revizyon turu", sMusicCheck: "Müzik lisansı: ayrıca kontrol edilecek",
    dl: "Özeti indir", copySummary: "Özeti kopyala",
  },
  en: {
    film: "Film", length: "Finished film length", sec: "s", shotMode: "How will you give the number of shots?", byCount: "Number of shots", byAverage: "Average shot length", shots: "Number of shots", avgShot: "Average shot length",
    gen: "Generation", clip: "Clip length per generation", clipHint: "What your model returns in one generation. A shot longer than this is joined from several clips.",
    takes: "Generations per usable clip", takesHint: "In AI video not every generation is usable: motion breaks, details drift or the model does not follow the prompt. So each clip you keep takes several attempts. Set this ratio from your own experience; the value here is only a starting point.",
    resolution: "Resolution", resolutionHint: "On most platforms the unit cost changes with resolution. Enter the unit cost of the resolution you choose below.",
    rate: "Your unit cost", basis: "Unit", perGen: "Per generation", perSec: "Per generated second", rateValue: "Cost", unit: "Currency or credits", unitHint: "Free text: credits, USD, TRY…",
    rateHint: "This tool knows no prices. Find the unit cost for your plan on your platform's current pricing page and enter it here.",
    pricing: "Official pricing pages", pricingNone: "No model data has been added yet; take the unit cost from your platform's own pricing page.", pricingNote: "Prices change often, so they are not copied here; only the page is linked.",
    scope: "Production scope", concept: "Concept and script", conceptReady: "Ready", conceptOutline: "An outline exists", conceptNone: "From scratch", sources: "Source material to prepare", renders: "Renders", photos: "Product photos", logo: "Logo", footage: "Live footage",
    sourcesHint: "Select only what has to be prepared or cleaned up.", sound: "Sound design", music: "Music", musicNone: "None", musicLibrary: "Licensed library", musicCustom: "Custom score", voice: "Voice-over",
    revisions: "Revision rounds", ratios: "Aspect ratios to deliver", languages: "Languages",
    tabs: "Result section", tabGen: "Generation cost", tabScope: "Production scope", tabSummary: "Project summary",
    totalGen: "Total generations", totalSec: "Total generated footage", totalCost: "Total generation cost", perSecond: "Per finished second", keepers: "Usable clips needed", unused: "Generated footage that is not used",
    enterRate: "Enter your unit cost", sens: "When the ratio changes", sensNote: "The same film at other generations-per-clip ratios. The marked row is your value.", colTakes: "Per clip", colGen: "Generations", colSec: "Seconds", colCost: "Cost",
    effort: "Effort breakdown", effortNote: "Relative effort, not money: each line is shown as a share of the total. The weights are this tool's stated assumptions, not measurements.",
    arithmetic: "This is not a price list: it is arithmetic on the numbers you enter. Generation cost is not the whole production; concept, edit, sound and revisions are work on top of it.",
    lines: {
      concept: ["Concept and script", "Shrinks the more of the idea exists; grows with the film's length."],
      storyboard: ["Storyboard and shot list", "Grows with the number of shots."],
      sources: ["Source material preparation", "Each kind of material to prepare (renders, product photos, logo, footage) adds to it."],
      generation: ["Generation and selection", "Grows with the number of shots and the generations-per-clip ratio: every attempt is watched and judged."],
      edit: ["Edit", "Grows with the number of shots and the film's length."],
      sound: ["Sound design", "Grows with the film's length; zero when switched off."],
      music: ["Music", "Library music is little work, a custom score is more. Licensing is a separate line: check the permitted use and term yourself."],
      colour: ["Colour and finishing", "Grows with the film's length; a 4K delivery adds upscaling and checking."],
      revisions: ["Revisions", "Each round reopens part of the generation, edit and colour work."],
      versions: ["Aspect ratio versions", "Each further ratio repeats part of the edit and finishing."],
      voice: ["Voice-over", "Grows with the film's length; zero when switched off."],
      languages: ["Languages", "Each further language adds subtitles and on-screen text, and a new recording when there is a voice-over."],
    },
    sTitle: "AI video project scope", sFilm: "Film", sGen: "Generation (from my own numbers)", sScope: "Production scope (shares of relative effort)", sNote: "Note: this summary is not a quote; it describes the scope.",
    sLength: "Finished length", sShots: "Shots", sAvg: "avg.", sClip: "Clip length", sTakes: "Generations per clip", sRes: "Resolution", sRatios: "Aspect ratios", sLang: "Languages", sRev: "Revision rounds", sMusicCheck: "Music licence: to be checked separately",
    dl: "Download summary", copySummary: "Copy summary",
  },
};

type Tab = "gen" | "scope" | "summary";
type State = {
  length: number; shotMode: "count" | "average"; shots: number; avgShot: number; clip: number; takes: number; resolution: ScopeInput["resolution"];
  basis: Basis; rate: number; unit: string; concept: ScopeInput["concept"]; sources: string[]; sound: boolean; music: ScopeInput["music"]; voice: boolean;
  revisions: number; ratios: number; languages: number; tab: Tab;
};
const initial: State = {
  length: 30, shotMode: "count", shots: 10, avgShot: 3, clip: 5, takes: 4, resolution: "1080p", basis: "generation", rate: 0, unit: "", concept: "outline",
  sources: [], sound: true, music: "library", voice: false, revisions: 2, ratios: 1, languages: 1, tab: "gen",
};

const examples: Record<Locale, { label: string; value: Partial<State> }[]> = {
  tr: [
    { label: "30 sn proje tanıtımı", value: { length: 30, shotMode: "count", shots: 10, clip: 5, takes: 4, sources: ["renders", "logo"], ratios: 2, voice: false } },
    { label: "15 sn dikey reklam", value: { length: 15, shotMode: "average", avgShot: 2.5, clip: 5, takes: 5, sources: ["photos", "logo"], ratios: 1, voice: false } },
    { label: "60 sn marka filmi", value: { length: 60, shotMode: "count", shots: 22, clip: 8, takes: 4, sources: ["photos", "logo"], ratios: 3, voice: true, languages: 2 } },
  ],
  en: [
    { label: "30 s project film", value: { length: 30, shotMode: "count", shots: 10, clip: 5, takes: 4, sources: ["renders", "logo"], ratios: 2, voice: false } },
    { label: "15 s vertical ad", value: { length: 15, shotMode: "average", avgShot: 2.5, clip: 5, takes: 5, sources: ["photos", "logo"], ratios: 1, voice: false } },
    { label: "60 s brand film", value: { length: 60, shotMode: "count", shots: 22, clip: 8, takes: 4, sources: ["photos", "logo"], ratios: 3, voice: true, languages: 2 } },
  ],
};

export default function VideoCostTool({ locale }: { locale: Locale }) {
  const t = text[locale];
  const k = kitText[locale];
  const { state: raw, set, reset, shareUrl } = useToolState<State>(KEY, initial);
  // A shared link can carry any string for the tab.
  const s: State = { ...raw, tab: raw.tab === "scope" || raw.tab === "summary" ? raw.tab : "gen" };
  const unit = s.unit.trim() || (locale === "tr" ? "kredi" : "credits");
  const input = { length: s.length, shotMode: s.shotMode, shots: s.shots, avgShot: s.avgShot, clip: s.clip, takes: s.takes, basis: s.basis, rate: s.rate };
  const g = generation(input);
  const rows = sensitivity(input);
  const sc = scope({ length: s.length, shots: g.shots, takes: s.takes, concept: s.concept, sources: s.sources, resolution: s.resolution, sound: s.sound, music: s.music, voice: s.voice, revisions: s.revisions, ratios: s.ratios, languages: s.languages });
  const n = (v: number, d = 2) => fmt(v, locale, d);
  const money = (v: number) => (s.rate > 0 ? `${n(v)} ${unit}` : t.enterRate);
  const pct = (v: number) => `${Math.round(v * 100)}%`;
  const priced = videoModels.filter((m) => m.pricingUrl);
  const active = sc.lines.filter((l) => l.units > 0).sort((a, b) => b.units - a.units);
  const sourceNames: Record<string, string> = { renders: t.renders, photos: t.photos, logo: t.logo, footage: t.footage };

  const summary = [
    t.sTitle,
    "",
    `${t.sFilm}`,
    `- ${t.sLength}: ${n(s.length)} ${t.sec}`,
    `- ${t.sShots}: ${g.shots} (${t.sAvg} ${n(g.avgShot, 1)} ${t.sec})`,
    `- ${t.sRes}: ${s.resolution}`,
    `- ${t.sRatios}: ${s.ratios}`,
    `- ${t.sLang}: ${s.languages}`,
    `- ${t.sRev}: ${s.revisions}`,
    s.sources.length ? `- ${t.sources}: ${s.sources.map((x) => sourceNames[x] ?? x).join(", ")}` : null,
    s.music !== "none" ? `- ${t.sMusicCheck}` : null,
    "",
    t.sGen,
    `- ${t.sClip}: ${n(s.clip)} ${t.sec}`,
    `- ${t.sTakes}: ${n(s.takes, 1)}`,
    `- ${t.totalGen}: ${n(g.generations, 0)}`,
    `- ${t.totalSec}: ${n(g.seconds, 0)} ${t.sec}`,
    s.rate > 0 ? `- ${t.totalCost}: ${n(g.cost)} ${unit} (${n(g.perFinishedSecond)} ${unit} / ${t.sec})` : null,
    "",
    t.sScope,
    ...active.map((l) => `- ${t.lines[l.key as Line][0]}: ${pct(l.share)}`),
    "",
    t.sNote,
  ].filter((l) => l !== null).join("\n");

  return (
    <Workbench
      wide
      controls={
        <>
          <Group title={t.film}>
            <Examples items={examples[locale]} onPick={(v) => set(v)} locale={locale} />
            <NumberInput label={t.length} value={s.length} onChange={(length) => set({ length })} min={1} max={3600} unit={t.sec} />
            <Chips label={t.shotMode} value={s.shotMode} onChange={(v) => v && set({ shotMode: v })} options={[{ value: "count", label: t.byCount }, { value: "average", label: t.byAverage }]} />
            {s.shotMode === "count" ? (
              <NumberInput label={t.shots} value={s.shots} onChange={(shots) => set({ shots })} min={1} max={500} />
            ) : (
              <NumberInput label={t.avgShot} value={s.avgShot} onChange={(avgShot) => set({ avgShot })} min={0.5} max={120} step={0.5} unit={t.sec} />
            )}
          </Group>
          <Group title={t.gen}>
            <NumberInput label={t.clip} value={s.clip} onChange={(clip) => set({ clip })} min={1} max={120} unit={t.sec} hint={t.clipHint} />
            <Slider label={t.takes} value={s.takes} onChange={(takes) => set({ takes })} min={1} max={12} step={0.5} unit="×" hint={t.takesHint} />
            <Chips label={t.resolution} value={s.resolution} onChange={(v) => v && set({ resolution: v })} hint={t.resolutionHint} options={[{ value: "720p", label: "720p" }, { value: "1080p", label: "1080p" }, { value: "4k", label: "4K" }]} />
          </Group>
          <Group title={t.rate} hint={t.rateHint}>
            <Chips label={t.basis} value={s.basis} onChange={(v) => v && set({ basis: v })} options={[{ value: "generation", label: t.perGen }, { value: "second", label: t.perSec }]} />
            <div className="tk-cols">
              <NumberInput label={t.rateValue} value={s.rate} onChange={(rate) => set({ rate })} min={0} max={1000000} step={0.01} />
              <TextInput label={t.unit} value={s.unit} onChange={(u) => set({ unit: u })} placeholder={locale === "tr" ? "kredi" : "credits"} hint={t.unitHint} maxLength={12} />
            </div>
            <div className="tk-field">
              <span className="tk-label">{t.pricing}</span>
              {priced.length ? (
                <ul className="vc-links">
                  {priced.map((m) => (
                    <li key={m.key}>
                      <a href={m.pricingUrl!} target="_blank" rel="noopener noreferrer nofollow">
                        {m.name}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
              <p className="tk-hint">{priced.length ? t.pricingNote : t.pricingNone}</p>
            </div>
          </Group>
          <Group title={t.scope}>
            <Chips label={t.concept} value={s.concept} onChange={(v) => v && set({ concept: v })} options={[{ value: "ready", label: t.conceptReady }, { value: "outline", label: t.conceptOutline }, { value: "none", label: t.conceptNone }]} />
            <MultiChips label={t.sources} value={s.sources} onChange={(sources) => set({ sources })} hint={t.sourcesHint} options={[{ value: "renders", label: t.renders }, { value: "photos", label: t.photos }, { value: "logo", label: t.logo }, { value: "footage", label: t.footage }]} />
            <Chips label={t.music} value={s.music} onChange={(v) => v && set({ music: v })} options={[{ value: "none", label: t.musicNone }, { value: "library", label: t.musicLibrary }, { value: "custom", label: t.musicCustom }]} />
            <div className="tk-cols">
              <Switch label={t.sound} checked={s.sound} onChange={(sound) => set({ sound })} />
              <Switch label={t.voice} checked={s.voice} onChange={(voice) => set({ voice })} />
            </div>
            <Slider label={t.revisions} value={s.revisions} onChange={(revisions) => set({ revisions })} min={0} max={6} />
            <div className="tk-cols">
              <NumberInput label={t.ratios} value={s.ratios} onChange={(ratios) => set({ ratios })} min={1} max={6} />
              <NumberInput label={t.languages} value={s.languages} onChange={(languages) => set({ languages })} min={1} max={12} />
            </div>
          </Group>
          <p className="tk-local">{k.local}</p>
        </>
      }
      output={
        <Output
          text={s.tab === "summary" ? summary : ""}
          locale={locale}
          label={{ gen: t.tabGen, scope: t.tabScope, summary: t.tabSummary }[s.tab]}
          tabs={<Tabs value={s.tab} onChange={(tab) => set({ tab })} label={t.tabs} options={[{ value: "gen", label: t.tabGen }, { value: "scope", label: t.tabScope }, { value: "summary", label: t.tabSummary }]} />}
          note={t.arithmetic}
          actions={
            <>
              <QuoteButton summary={summary} locale={locale} toolKey={KEY} />
              <CopyButton text={summary} locale={locale} toolKey={KEY} primary={false} label={t.copySummary} />
              <DownloadButton text={summary} filename="ai-video-scope.txt" locale={locale} toolKey={KEY} label={t.dl} />
              <ShareButton url={shareUrl} title={t.sTitle} locale={locale} toolKey={KEY} />
              <Btn onClick={reset}>{k.clear}</Btn>
            </>
          }
        >
          <div aria-live="polite">
            {s.tab === "gen" && (
              <>
                <dl className="tk-stats">
                  <div className="tk-stat tk-stat-wide" data-accent>
                    <dt>{t.totalCost}</dt>
                    <dd>{money(g.cost)}</dd>
                  </div>
                  <div className="tk-stat">
                    <dt>{t.perSecond}</dt>
                    <dd>{money(g.perFinishedSecond)}</dd>
                  </div>
                  <div className="tk-stat">
                    <dt>{t.totalGen}</dt>
                    <dd>{n(g.generations, 0)}</dd>
                  </div>
                  <div className="tk-stat">
                    <dt>{t.totalSec}</dt>
                    <dd>
                      {n(g.seconds, 0)} {t.sec}
                    </dd>
                  </div>
                  <div className="tk-stat">
                    <dt>{t.keepers}</dt>
                    <dd>{n(g.keepers, 0)}</dd>
                  </div>
                  <div className="tk-stat tk-stat-wide">
                    <dt>{t.unused}</dt>
                    <dd>{pct(g.wasteShare)}</dd>
                  </div>
                </dl>
                <div className="vc-block">
                  <h3>{t.sens}</h3>
                  <p>{t.sensNote}</p>
                  <div className="vc-scroll">
                    <table className="vc-table">
                      <thead>
                        <tr>
                          <th scope="col">{t.colTakes}</th>
                          <th scope="col">{t.colGen}</th>
                          <th scope="col">{t.colSec}</th>
                          <th scope="col">{t.colCost}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((r) => (
                          <tr key={r.takes} data-current={r.current}>
                            <td>{n(r.takes, 1)}×</td>
                            <td>{n(r.generations, 0)}</td>
                            <td>{n(r.seconds, 0)}</td>
                            <td>{s.rate > 0 ? `${n(r.cost)} ${unit}` : "·"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
            {s.tab === "scope" && (
              <div className="vc-block" style={{ marginTop: 0 }}>
                <h3>{t.effort}</h3>
                <p>{t.effortNote}</p>
                <ul className="vc-bars">
                  {active.map((l) => (
                    <li key={l.key}>
                      <header>
                        <span>{t.lines[l.key][0]}</span>
                        <span>{pct(l.share)}</span>
                      </header>
                      <i aria-hidden>
                        <b style={{ width: `${l.share * 100}%` }} />
                      </i>
                      <p>{t.lines[l.key][1]}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {s.tab === "summary" && (
              <div className="tk-result-body">
                <pre className="tk-plain">{summary}</pre>
              </div>
            )}
          </div>
        </Output>
      }
    />
  );
}
