"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { aiErrorText, runAi, useAiStatus } from "@/lib/ai/client";
import { Btn, CopyButton, DownloadButton, Examples, Group, Output, ShareButton, Tabs, TextArea, TextInput, Workbench, kitText, useToolState } from "@/components/tools/kit";
import { ACCEPT, CELLS, MAX_FILE, MAX_SEND, analyse, buildPrompt, fit, toJson, type Analysis } from "./logic";
import "./style.css";

// Image to prompt. The local mode measures the picture on a canvas in the
// browser and never uploads it. The optional model mode sends a downscaled
// copy to the server route only after the visitor confirms the notice.

const KEY = "image-to-prompt";

const text = {
  tr: {
    image: "Görsel", drop: "Görseli buraya bırak, yapıştır ya da seç", dropHint: "JPEG, PNG veya WebP. Yerel analizde görsel cihazından çıkmaz.", change: "Başka görsel seç",
    badType: "Yalnızca JPEG, PNG veya WebP görseller açılabilir.", tooBig: "Görsel çok büyük (en fazla 20 MB).", unreadable: "Bu görsel açılamadı.",
    content: "İçerik: bunu sen yazarsın", contentHint: "Kurallar pikselleri ölçer; resimde ne olduğunu göremez. Konuyu, mekânı ve stili sen yazarsın, ölçülen ışık, palet ve kadraj bilgisi prompta eklenir.",
    subject: "Konu", subjectPh: "cam cepheli modern bir villa, alacakaranlıkta", setting: "Mekân ve ortam", settingPh: "deniz kenarında yamaç, arkada çam ağaçları", style: "Stil", stylePh: "mimari fotoğraf, sinematik, gerçekçi",
    extra: "Ek not", extraPh: "geniş açı lens, insan yok",
    tabs: "Çıktı biçimi", prompt: "Prompt", palette: "Palet", measures: "Ölçümler", json: "JSON", ai: "Yapay zekâ tarifi",
    empty: "Bir görsel ekle; ölçümler ve prompt burada oluşur.", local: "Yerel analiz: görsel tarayıcında ölçülür ve hiçbir yere gönderilmez. Prompt, ölçümlerden ve senin yazdıklarından kurulur; bir model yazmaz.",
    size: "Boyut", ratio: "En yakın standart oran", orientation: "Yön", brightness: "Ortalama parlaklık", key: "Ton", contrast: "Kontrast", temperature: "Renk sıcaklığı", saturation: "Doygunluk",
    weight: "Görsel ağırlık", depth: "Alan derinliği (tahmin)", share: "pay", weightGrid: "Üçler ızgarasında ayrıntı yoğunluğu (%)",
    portrait: "Dikey", landscape: "Yatay", square: "Kare", low: "düşük", mid: "orta", high: "yüksek", lowKey: "koyu (low-key)", midKey: "dengeli", highKey: "açık (high-key)",
    warm: "sıcak", cool: "soğuk", neutral: "nötr", muted: "soluk", moderate: "doğal", vivid: "canlı", even: "kadraja eşit yayılmış",
    shallow: "sığ: net bölge dar, arka plan yumuşak", deep: "derin: kadrajın geneli net", unclear: "belirsiz", depthNote: "Alan derinliği, keskinliğin kadraja nasıl dağıldığından tahmin edilir; düz bir duvar önündeki net bir nesne de aynı sonucu verir.",
    cells: ["sol üst", "üst orta", "sağ üst", "sol orta", "merkez", "sağ orta", "sol alt", "alt orta", "sağ alt"],
    namesNote: "Renk adları İngilizce yazılır, çünkü prompt İngilizce kurulur.",
    aiTitle: "Yapay zekâ ile tarif et", aiNotice: "Bu seçenek görselin küçültülmüş bir kopyasını tarif edilmesi için model sağlayıcısına (Anthropic) gönderir. Görsel bu sitede saklanmaz. Yukarıdaki yerel analiz bundan bağımsız çalışır.",
    aiConfirm: "Göndermek üzeresin: görsel Anthropic'e iletilecek ve bu site tarafından saklanmayacak. Devam edilsin mi?", aiSend: "Görseli gönder ve tarif et", aiCancel: "Vazgeç", aiBusy: "Tarif ediliyor…",
    aiNote: "Bu metni bir yapay zekâ modeli (Anthropic Claude) görsele bakarak yazdı. Kullanmadan önce oku.", aiNeedsImage: "Önce bir görsel ekle.",
    download: "TXT indir", dlJson: "JSON indir",
  },
  en: {
    image: "Image", drop: "Drop an image here, paste it or choose a file", dropHint: "JPEG, PNG or WebP. In local analysis the image does not leave your device.", change: "Choose another image",
    badType: "Only JPEG, PNG or WebP images can be opened.", tooBig: "The image is too large (20 MB at most).", unreadable: "This image could not be opened.",
    content: "Content: you write this", contentHint: "The rules measure pixels; they cannot see what is in the picture. You write the subject, setting and style, and the measured light, palette and framing are added to the prompt.",
    subject: "Subject", subjectPh: "a modern villa with a glass facade at dusk", setting: "Setting", settingPh: "hillside above the sea, pine trees behind", style: "Style", stylePh: "architectural photography, cinematic, realistic",
    extra: "Extra note", extraPh: "wide-angle lens, no people",
    tabs: "Output format", prompt: "Prompt", palette: "Palette", measures: "Measurements", json: "JSON", ai: "AI description",
    empty: "Add an image; the measurements and the prompt build here.", local: "Local analysis: the image is measured in your browser and sent nowhere. The prompt is assembled from the measurements and from what you type; no model writes it.",
    size: "Size", ratio: "Nearest standard ratio", orientation: "Orientation", brightness: "Average brightness", key: "Key", contrast: "Contrast", temperature: "Colour temperature", saturation: "Saturation",
    weight: "Visual weight", depth: "Depth of field (estimate)", share: "share", weightGrid: "Detail density on the thirds grid (%)",
    portrait: "Portrait", landscape: "Landscape", square: "Square", low: "low", mid: "medium", high: "high", lowKey: "dark (low-key)", midKey: "balanced", highKey: "bright (high-key)",
    warm: "warm", cool: "cool", neutral: "neutral", muted: "muted", moderate: "natural", vivid: "vivid", even: "spread evenly across the frame",
    shallow: "shallow: a narrow sharp zone, soft background", deep: "deep: most of the frame is sharp", unclear: "unclear", depthNote: "Depth of field is guessed from how sharpness is spread over the frame; a sharp object in front of a plain wall gives the same reading.",
    cells: [...CELLS] as string[],
    namesNote: "Colour names are in English because the prompt is built in English.",
    aiTitle: "Describe with AI", aiNotice: "This option sends a downscaled copy of the image to the model provider (Anthropic) to be described. The image is not stored by this site. The local analysis above works without it.",
    aiConfirm: "You are about to send it: the image will go to Anthropic and will not be stored by this site. Continue?", aiSend: "Send the image and describe it", aiCancel: "Cancel", aiBusy: "Describing…",
    aiNote: "An AI model (Anthropic Claude) wrote this text by looking at the image. Read it before you use it.", aiNeedsImage: "Add an image first.",
    download: "Download TXT", dlJson: "Download JSON",
  },
};

type Tab = "prompt" | "palette" | "measures" | "json" | "ai";
type State = { subject: string; setting: string; style: string; extra: string; tab: Tab };
const initial: State = { subject: "", setting: "", style: "", extra: "", tab: "prompt" };

const examples = {
  tr: [
    { label: "Mimari dış çekim", value: { subject: "cam cepheli modern bir konut projesi", setting: "alacakaranlık, ıslak taş zemin, arkada şehir ışıkları", style: "mimari fotoğraf, sinematik, gerçekçi" } },
    { label: "Ürün", value: { subject: "mat siyah bir parfüm şişesi", setting: "koyu taş yüzey, yandan tek ışık", style: "stüdyo ürün fotoğrafı, minimal" } },
    { label: "Portre", value: { subject: "pencere kenarında oturan bir kadın portresi", setting: "sade bir iç mekân, doğal ışık", style: "35mm film görünümü, yumuşak tonlar" } },
  ],
  en: [
    { label: "Architecture exterior", value: { subject: "a modern residential building with a glass facade", setting: "dusk, wet stone paving, city lights behind", style: "architectural photography, cinematic, realistic" } },
    { label: "Product", value: { subject: "a matte black perfume bottle", setting: "dark stone surface, a single light from the side", style: "studio product photography, minimal" } },
    { label: "Portrait", value: { subject: "portrait of a woman sitting by a window", setting: "a plain interior, natural light", style: "35mm film look, soft tones" } },
  ],
};

type Picture = { url: string; name: string; file: Blob };
type Ai = { phase: "idle" | "confirm" | "busy"; text: string; error: string };
const idle: Ai = { phase: "idle", text: "", error: "" };

async function draw(file: Blob, max: number, background?: string) {
  const bitmap = await createImageBitmap(file);
  const size = fit(bitmap.width, bitmap.height, max);
  const canvas = document.createElement("canvas");
  canvas.width = size.width;
  canvas.height = size.height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  if (background) {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, size.width, size.height);
  }
  ctx.drawImage(bitmap, 0, 0, size.width, size.height);
  const original = { width: bitmap.width, height: bitmap.height };
  bitmap.close();
  return { canvas, ctx, size, original };
}

export default function ImageToPromptTool({ locale }: { locale: Locale }) {
  const t = text[locale];
  const k = kitText[locale];
  const { state, set, reset, shareUrl } = useToolState<State>(KEY, initial);
  const ai = useAiStatus();
  const aiOn = ai.available && ai.tasks.includes("image-to-prompt");
  const [picture, setPicture] = useState<Picture | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);
  const [model, setModel] = useState<Ai>(idle);
  const url = useRef("");

  const open = useCallback(
    async (file: Blob, name: string) => {
      const msg = text[locale];
      setError("");
      if (!ACCEPT.includes(file.type)) return setError(msg.badType);
      if (file.size > MAX_FILE) return setError(msg.tooBig);
      try {
        const { ctx, size, original } = await draw(file, 256);
        const data = ctx.getImageData(0, 0, size.width, size.height).data;
        const next = analyse(data, size.width, size.height, original.width, original.height);
        if (url.current) URL.revokeObjectURL(url.current);
        url.current = URL.createObjectURL(file);
        setPicture({ url: url.current, name, file });
        setAnalysis(next);
        setModel(idle);
      } catch {
        setError(msg.unreadable);
      }
    },
    [locale],
  );

  // Paste an image from the clipboard anywhere on the page.
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const file = [...(e.clipboardData?.files ?? [])].find((f) => f.type.startsWith("image/"));
      if (!file) return;
      e.preventDefault();
      void open(file, file.name || "clipboard");
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [open]);
  useEffect(
    () => () => {
      if (url.current) URL.revokeObjectURL(url.current);
    },
    [],
  );

  const clear = () => {
    if (url.current) URL.revokeObjectURL(url.current);
    url.current = "";
    setPicture(null);
    setAnalysis(null);
    setError("");
    setModel(idle);
    reset();
  };

  // Downscaled JPEG (long edge ≤ 1568 px), sent only after the confirm step.
  const describe = async () => {
    if (!picture) return;
    setModel({ ...idle, phase: "busy" });
    try {
      let dataUrl = "";
      for (const quality of [0.85, 0.7, 0.5]) {
        const { canvas } = await draw(picture.file, 1568, "#ffffff");
        dataUrl = canvas.toDataURL("image/jpeg", quality);
        if (dataUrl.length <= MAX_SEND) break;
      }
      if (!dataUrl.startsWith("data:image/jpeg") || dataUrl.length > MAX_SEND) return setModel({ ...idle, error: aiErrorText[locale]["too-large"] });
      const notes: Record<string, string> = {};
      for (const key of ["subject", "setting", "style", "extra"] as const) if (state[key].trim()) notes[key] = state[key].trim();
      const out = await runAi("image-to-prompt", locale, notes, dataUrl);
      if (out.ok) {
        setModel({ ...idle, text: out.text });
        set({ tab: "ai" });
      } else setModel({ ...idle, error: aiErrorText[locale][out.error] });
    } catch {
      setModel({ ...idle, error: aiErrorText[locale].error });
    }
  };

  const notes = { subject: state.subject, setting: state.setting, style: state.style, extra: state.extra };
  const prompt = analysis ? buildPrompt(analysis, notes) : "";
  const json = analysis ? toJson(analysis, notes) : "";
  const levels = { low: t.low, mid: t.mid, high: t.high };
  const where = analysis ? (analysis.weight.even ? t.even : t.cells[analysis.weight.cell]) : "";
  const facts: [string, string][] = analysis
    ? [
        [t.size, `${analysis.width} × ${analysis.height} px`],
        [t.ratio, `${analysis.ratio} (${analysis.ratioExact.toFixed(3)}:1)`],
        [t.orientation, t[analysis.orientation]],
        [t.brightness, `${analysis.brightness} / 100`],
        [t.key, { low: t.lowKey, mid: t.midKey, high: t.highKey }[analysis.key]],
        [t.contrast, `${levels[analysis.contrastLevel]} (${analysis.contrast} / 100)`],
        [t.temperature, t[analysis.temperature]],
        [t.saturation, `${t[analysis.saturationLevel]} (${analysis.saturation} / 100)`],
        [t.weight, where],
        [t.depth, t[analysis.depth.estimate]],
      ]
    : [];
  const paletteText = analysis ? analysis.palette.map((s) => `${s.hex}  ${s.name}  ${Math.round(s.share * 100)}%`).join("\n") : "";
  const factsText = facts.map(([a, b]) => `${a}: ${b}`).join("\n");
  const tab: Tab = state.tab === "ai" && !model.text ? "prompt" : state.tab;
  const current = { prompt, palette: paletteText, measures: factsText, json, ai: model.text }[tab];
  const tabOptions: { value: Tab; label: string }[] = [
    { value: "prompt", label: t.prompt }, { value: "palette", label: t.palette }, { value: "measures", label: t.measures }, { value: "json", label: t.json },
    ...(model.text ? [{ value: "ai" as Tab, label: t.ai }] : []),
  ];

  return (
    <Workbench
      controls={
        <>
          <Group title={t.image}>
            <label
              className="ip-drop"
              data-over={over}
              onDragOver={(e) => {
                e.preventDefault();
                setOver(true);
              }}
              onDragLeave={() => setOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setOver(false);
                const file = e.dataTransfer.files[0];
                if (file) void open(file, file.name);
              }}
            >
              <input
                type="file"
                accept={ACCEPT.join(",")}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void open(file, file.name);
                  e.target.value = "";
                }}
              />
              <span>
                <strong>{picture ? t.change : t.drop}</strong>
                {t.dropHint}
              </span>
            </label>
            {error && (
              <p className="ip-error" role="alert">
                {error}
              </p>
            )}
            {picture && analysis && (
              <div className="ip-preview">
                {/* A local blob preview; the optimiser has nothing to fetch. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={picture.url} alt="" />
                <p>
                  {picture.name}
                  <br />
                  {analysis.width} × {analysis.height} px
                </p>
              </div>
            )}
          </Group>
          <Group title={t.content} hint={t.contentHint}>
            <TextInput label={t.subject} value={state.subject} onChange={(subject) => set({ subject })} placeholder={t.subjectPh} maxLength={300} />
            <TextInput label={t.setting} value={state.setting} onChange={(setting) => set({ setting })} placeholder={t.settingPh} optional={k.optional} maxLength={300} />
            <TextInput label={t.style} value={state.style} onChange={(style) => set({ style })} placeholder={t.stylePh} optional={k.optional} maxLength={300} />
            <TextArea label={t.extra} value={state.extra} onChange={(extra) => set({ extra })} placeholder={t.extraPh} optional={k.optional} maxLength={400} rows={2} />
            <Examples items={examples[locale]} onPick={(v) => set(v)} locale={locale} />
          </Group>
          {aiOn && (
            <Group title={t.aiTitle}>
              <div className="ip-ai">
                <p>{t.aiNotice}</p>
                {model.phase === "confirm" ? (
                  <>
                    <p>
                      <strong>{t.aiConfirm}</strong>
                    </p>
                    <div>
                      <Btn primary onClick={describe}>
                        {t.aiSend}
                      </Btn>
                      <Btn onClick={() => setModel((m) => ({ ...m, phase: "idle" }))}>{t.aiCancel}</Btn>
                    </div>
                  </>
                ) : (
                  <div>
                    <Btn disabled={!picture || model.phase === "busy"} onClick={() => setModel((m) => ({ ...m, phase: "confirm", error: "" }))} title={picture ? undefined : t.aiNeedsImage}>
                      {model.phase === "busy" ? t.aiBusy : t.aiTitle}
                    </Btn>
                  </div>
                )}
                {model.error && (
                  <p className="ip-error" role="alert">
                    {model.error}
                  </p>
                )}
              </div>
            </Group>
          )}
          <p className="tk-local">{t.local}</p>
        </>
      }
      output={
        <Output
          text={current}
          locale={locale}
          label={tabOptions.find((o) => o.value === tab)?.label}
          tabs={<Tabs value={tab} onChange={(v) => set({ tab: v })} options={tabOptions} label={t.tabs} />}
          note={!analysis ? undefined : tab === "ai" ? <strong>{t.aiNote}</strong> : tab === "palette" ? t.namesNote : tab === "measures" ? t.depthNote : t.contentHint}
          actions={
            <>
              <CopyButton text={current} locale={locale} toolKey={KEY} />
              <DownloadButton text={current} filename={tab === "json" ? "image-prompt.json" : "image-prompt.txt"} locale={locale} toolKey={KEY} label={tab === "json" ? t.dlJson : t.download} mime={tab === "json" ? "application/json" : "text/plain"} />
              <ShareButton url={shareUrl} title={t.prompt} locale={locale} toolKey={KEY} />
              <Btn onClick={clear}>{k.clear}</Btn>
            </>
          }
        >
          <div className="tk-result-body" aria-live="polite">
            {!analysis ? (
              <p className="tk-empty">{t.empty}</p>
            ) : tab === "palette" ? (
              <ul className="ip-swatches">
                {analysis.palette.map((s) => (
                  <li key={s.hex}>
                    <i style={{ background: s.hex }} aria-hidden />
                    <div>
                      <code>{s.hex}</code>
                      <span>{s.name}</span>
                    </div>
                    <em>
                      {Math.round(s.share * 100)}% {t.share}
                    </em>
                  </li>
                ))}
              </ul>
            ) : tab === "measures" ? (
              <>
                <dl className="ip-facts">
                  {facts.map(([a, b]) => (
                    <div key={a} style={{ display: "contents" }}>
                      <dt>{a}</dt>
                      <dd>{b}</dd>
                    </div>
                  ))}
                </dl>
                <div className="ip-grid" role="img" aria-label={`${t.weightGrid}: ${where}`}>
                  {analysis.weight.grid.map((v, i) => (
                    <span key={i} data-top={!analysis.weight.even && i === analysis.weight.cell}>
                      {Math.round(v * 100)}
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <pre className={tab === "ai" ? "tk-plain" : undefined}>{current}</pre>
            )}
          </div>
        </Output>
      }
    />
  );
}
