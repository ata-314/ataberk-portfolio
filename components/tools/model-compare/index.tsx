"use client";

import type { Locale } from "@/lib/i18n";
import { videoModels } from "@/content/hub/video-models";
import { Btn, CopyButton, DownloadButton, Group, MultiChips, Output, ShareButton, Slider, Tabs, Workbench, kitText, useToolState } from "@/components/tools/kit";
import { MUSTS, NEEDS, fit, satisfying, table, toMarkdown, type Need, type Row, type Words } from "./logic";
import "./style.css";

// AI video model comparison: documented capabilities side by side, read from
// content/hub/video-models.ts. Works with any number of entries, zero included.

const KEY = "model-compare";
const MAX = 4;

const text = {
  tr: {
    none: "Model verisi henüz eklenmedi. Her modelin bilgisi üreticisinin resmî sayfalarından okunup tarihiyle birlikte eklenir; eklendiğinde karşılaştırma burada açılır.",
    filters: "Şunu desteklemeli", filtersHint: "Seçtiklerin, verisinde bu özelliği açıkça gösteren modelleri bırakır. Belirtilmemiş bir özellik destek sayılmaz.", minDur: "En az klip süresi", sec: "sn",
    pick: "Karşılaştırılacak modeller", pickHint: "2 ile 4 model seç.", noMatch: "Bu filtrelere uyan model yok. Bir filtreyi kaldır.",
    helper: "Planıma hangisi uyar?", helperHint: "Planının ihtiyaçlarını seç; verisi hepsini karşılayan modeller gerekçesiyle listelenir.", needDur: "Planın en az süresi",
    needs: {
      textToVideo: "Metinden video", imageToVideo: "Görselden video (başlangıç karesi)", endFrame: "Bitiş karesi", referenceImages: "Referans görseller", nativeAudio: "Yerleşik ses", negativePrompt: "Negatif prompt",
      multiShot: "Tek prompttan çok plan", nativeCamera: "Yerleşik kamera kontrolü", vertical: "9:16", landscape: "16:9", hd: "1080p ve üstü", duration: "Süre eşiği",
    },
    rows: {
      version: "Sürüm", maker: "Üretici", access: "Erişim", durations: "Klip süreleri", aspectRatios: "En-boy oranları", resolutions: "Çözünürlükler", fps: "FPS", textToVideo: "Metinden video", imageToVideo: "Görselden video",
      endFrame: "Bitiş karesi", referenceImages: "Referans görseller", nativeAudio: "Yerleşik ses", negativePrompt: "Negatif prompt", multiShot: "Çok plan", cameraControl: "Kamera kontrolü",
    },
    words: { yes: "Var", no: "Yok", notStated: "belirtilmemiş", prompt: "Prompt ile", native: "Yerleşik kontrol", seconds: "sn" },
    tabs: "Görünüm", tabTable: "Karşılaştırma", tabFit: "Planıma uyanlar", feature: "Özellik", checked: "Kontrol tarihi", sources: "Kaynaklar",
    legend: "İşaretli satırlarda seçtiğin modeller birbirinden ayrılıyor.", pickTwo: "Karşılaştırmak için en az iki model seç.",
    scope: "Bu araç yalnızca üreticilerin belgelediği özellikleri gösterir. Görüntü kalitesini sıralamaz; hangi modelin daha iyi göründüğünü söylemez.",
    fitYes: "Verisi bütün ihtiyaçları karşılayanlar", fitOpen: "Belirtilmeyen özelliği olanlar", fitNo: "Verisine göre uymayanlar", fitNone: "İhtiyaç seç; sonuç burada oluşur.", fitEmpty: "Verisi bütün ihtiyaçları karşılayan model yok.",
    because: "Gerekçe", stated: "belgelenmiş", missing: "karşılamıyor", unknown: "belirtilmemiş", copyMd: "Tabloyu Markdown olarak kopyala", dlMd: "Markdown indir", title: "AI video modeli karşılaştırması",
  },
  en: {
    none: "No model data has been added yet. Each model's facts are read from its maker's official pages and added with the date; the comparison opens here once they are in.",
    filters: "Must support", filtersHint: "Your choices keep the models whose data clearly shows the feature. A feature that is not stated does not count as support.", minDur: "Minimum clip length", sec: "s",
    pick: "Models to compare", pickHint: "Choose 2 to 4 models.", noMatch: "No model matches these filters. Remove one.",
    helper: "Which fits my shot?", helperHint: "Choose what your shot needs; the models whose data satisfies all of it are listed with the reason.", needDur: "Shortest length your shot needs",
    needs: {
      textToVideo: "Text to video", imageToVideo: "Image to video (start frame)", endFrame: "End frame", referenceImages: "Reference images", nativeAudio: "Native audio", negativePrompt: "Negative prompt",
      multiShot: "Several shots from one prompt", nativeCamera: "Native camera control", vertical: "9:16", landscape: "16:9", hd: "1080p or higher", duration: "Length threshold",
    },
    rows: {
      version: "Version", maker: "Maker", access: "Access", durations: "Clip lengths", aspectRatios: "Aspect ratios", resolutions: "Resolutions", fps: "FPS", textToVideo: "Text to video", imageToVideo: "Image to video",
      endFrame: "End frame", referenceImages: "Reference images", nativeAudio: "Native audio", negativePrompt: "Negative prompt", multiShot: "Multi-shot", cameraControl: "Camera control",
    },
    words: { yes: "Yes", no: "No", notStated: "not stated", prompt: "Through the prompt", native: "Native control", seconds: "s" },
    tabs: "View", tabTable: "Comparison", tabFit: "Fits my shot", feature: "Feature", checked: "Date checked", sources: "Sources",
    legend: "Marked rows are where the models you chose differ.", pickTwo: "Choose at least two models to compare.",
    scope: "This tool states documented capabilities only. It does not rank picture quality or say which model looks better.",
    fitYes: "Data satisfies every need", fitOpen: "A needed feature is not stated", fitNo: "Ruled out by the data", fitNone: "Choose needs; the result builds here.", fitEmpty: "No model's data satisfies every need.",
    because: "Reason", stated: "documented", missing: "not met", unknown: "not stated", copyMd: "Copy table as Markdown", dlMd: "Download Markdown", title: "AI video model comparison",
  },
};

type Tab = "table" | "fit";
type State = { picked: string[]; must: string[]; minDur: number; needs: string[]; needDur: number; tab: Tab };
const initial: State = { picked: [], must: [], minDur: 5, needs: [], needDur: 5, tab: "table" };

const isNeed = (v: string): v is Need => (NEEDS as readonly string[]).includes(v);

export default function ModelCompareTool({ locale }: { locale: Locale }) {
  const t = text[locale];
  const k = kitText[locale];
  const { state: s, set, reset, shareUrl } = useToolState<State>(KEY, initial);
  const words: Words = t.words;

  const must = s.must.filter(isNeed).filter((n) => MUSTS.includes(n));
  const pool = satisfying(videoModels, must, s.minDur);
  // With nothing chosen, the first models of the list are shown.
  const chosen = s.picked.filter((key) => pool.some((m) => m.key === key)).slice(0, MAX);
  const picked = chosen.length ? chosen : pool.slice(0, Math.min(3, pool.length)).map((m) => m.key);
  const models = pool.filter((m) => picked.includes(m.key));
  const rows = table(models, locale, words);
  const markdown = models.length >= 2 ? toMarkdown(models, locale, words, t.rows as Record<Row, string>, { feature: t.feature, checked: t.checked, sources: t.sources }) : "";

  const needs = s.needs.filter(isNeed);
  const fitted = fit(videoModels, needs, s.needDur);
  const tab: Tab = s.tab === "fit" ? "fit" : "table";
  const needLabel = (n: Need) => (n === "duration" ? `≥ ${s.needDur} ${t.sec}` : t.needs[n]);
  const fitText = needs.length
    ? [`${t.fitYes}:`, ...(fitted.yes.length ? fitted.yes.map((r) => `- ${r.model.name} ${r.model.version}`) : [`- ${t.fitEmpty}`]), "", `${t.helper} ${needs.map(needLabel).join(", ")}`].join("\n")
    : "";
  const kind = (value: string) => (value === words.notStated ? "none" : value === words.yes ? "yes" : undefined);

  if (!videoModels.length) {
    return (
      <Workbench
        controls={<p className="tk-empty">{t.none}</p>}
        output={
          <Output text="" locale={locale} label={t.tabTable} note={t.scope}>
            <div className="tk-result-body">
              <p className="tk-empty">{t.none}</p>
            </div>
          </Output>
        }
      />
    );
  }

  const group = (title: string, list: typeof fitted.yes) =>
    list.length > 0 && (
      <div className="mc-block">
        <h3>{title}</h3>
        <ul className="mc-list">
          {list.map((r) => (
            <li key={r.model.key}>
              <b>
                {r.model.name} {r.model.version}
              </b>
              {t.because}: {r.checks.map((c) => `${needLabel(c.need)}: ${c.ok === true ? t.stated : c.ok === false ? t.missing : t.unknown}${c.evidence ? ` (${c.evidence})` : ""}`).join("; ")}.
            </li>
          ))}
        </ul>
      </div>
    );

  return (
    <Workbench
      controls={
        <>
          <Group title={t.filters} hint={t.filtersHint}>
            <MultiChips label={t.filters} value={must} onChange={(v) => set({ must: v })} options={MUSTS.map((n) => ({ value: n, label: n === "duration" ? `≥ ${s.minDur} ${t.sec}` : t.needs[n] }))} />
            {must.includes("duration") && <Slider label={t.minDur} value={s.minDur} onChange={(minDur) => set({ minDur })} min={2} max={60} unit={` ${t.sec}`} />}
          </Group>
          <Group title={t.pick} hint={pool.length ? t.pickHint : t.noMatch}>
            {pool.length > 0 && <MultiChips label={t.pick} value={picked} onChange={(v) => set({ picked: v })} max={MAX} options={pool.map((m) => ({ value: m.key, label: m.name, note: `${m.maker} · ${m.version}` }))} />}
          </Group>
          <Group title={t.helper} hint={t.helperHint}>
            <MultiChips label={t.helper} value={needs} onChange={(v) => set({ needs: v, tab: "fit" })} options={NEEDS.map((n) => ({ value: n, label: needLabel(n) }))} />
            {needs.includes("duration") && <Slider label={t.needDur} value={s.needDur} onChange={(needDur) => set({ needDur })} min={2} max={60} unit={` ${t.sec}`} />}
          </Group>
          <p className="tk-local">{k.local}</p>
        </>
      }
      output={
        <Output
          text=""
          locale={locale}
          label={tab === "fit" ? t.tabFit : t.tabTable}
          tabs={<Tabs value={tab} onChange={(v) => set({ tab: v })} label={t.tabs} options={[{ value: "table", label: t.tabTable }, { value: "fit", label: t.tabFit }]} />}
          note={t.scope}
          actions={
            <>
              <CopyButton text={tab === "fit" ? fitText : markdown} locale={locale} toolKey={KEY} label={tab === "fit" ? k.copy : t.copyMd} />
              {tab === "table" && <DownloadButton text={markdown} filename="ai-video-models.md" locale={locale} toolKey={KEY} label={t.dlMd} mime="text/markdown" />}
              <ShareButton url={shareUrl} title={t.title} locale={locale} toolKey={KEY} />
              <Btn onClick={reset}>{k.clear}</Btn>
            </>
          }
        >
          <div aria-live="polite">
            {tab === "table" ? (
              models.length < 2 ? (
                <div className="tk-result-body">
                  <p className="tk-empty">{pool.length ? t.pickTwo : t.noMatch}</p>
                </div>
              ) : (
                <>
                  <div className="mc-scroll">
                    <table className="mc-table">
                      <thead>
                        <tr>
                          <th scope="col">{t.feature}</th>
                          {models.map((m) => (
                            <th key={m.key} scope="col">
                              {m.name}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((r) => (
                          <tr key={r.row} data-differs={r.differs}>
                            <th scope="row">{t.rows[r.row]}</th>
                            {r.cells.map((c, i) => (
                              <td key={models[i].key} data-v={kind(c)}>
                                {c}
                              </td>
                            ))}
                          </tr>
                        ))}
                        <tr>
                          <th scope="row">{t.checked}</th>
                          {models.map((m) => (
                            <td key={m.key}>{m.checked}</td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="mc-legend">
                    <i aria-hidden />
                    {t.legend}
                  </p>
                  <div className="mc-block">
                    <h3>{t.sources}</h3>
                    <ul className="mc-list">
                      {models.map((m) => (
                        <li key={m.key}>
                          <b>{m.name}</b>
                          {m.sources.map((src, i) => (
                            <span key={src.url}>
                              {i > 0 && ", "}
                              <a href={src.url} target="_blank" rel="noopener noreferrer nofollow">
                                {src.label}
                              </a>
                            </span>
                          ))}
                          {m.sources.length > 0 && " · "}
                          {t.checked}: {m.checked}
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )
            ) : !needs.length ? (
              <div className="tk-result-body">
                <p className="tk-empty">{t.fitNone}</p>
              </div>
            ) : (
              <>
                {!fitted.yes.length && (
                  <div className="mc-block" style={{ marginTop: 0 }}>
                    <p>{t.fitEmpty}</p>
                  </div>
                )}
                {group(t.fitYes, fitted.yes)}
                {group(t.fitOpen, fitted.open)}
                {group(t.fitNo, fitted.no)}
              </>
            )}
          </div>
        </Output>
      }
    />
  );
}
