"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { track } from "@/lib/analytics";
import { bundleTemplate } from "@/lib/hub/bundle-template";
import { BRAND_MAX, HEX, templateFile, templatePrompt } from "@/lib/hub/template-file";

// The template running in a frame of this page, with the visitor's name and
// colour applied to it as they type. Everything happens in the browser: the
// name is not sent or stored, and the events only say which template it was.

const text = {
  tr: {
    brand: "Markanın adı", colour: "Renk", own: "Kendi rengin", desktop: "Masaüstü", tablet: "Tablet", phone: "Telefon", device: "Ekran boyu", full: "Tam ekran",
    reset: "Sıfırla", download: "HTML indir", prompt: "Promptu kopyala", copied: "Kopyalandı", failed: "İndirilemedi, yeniden dene", touch: "Sayfayı dene", frame: "Canlı şablon", loading: "Hazırlanıyor",
  },
  en: {
    brand: "Your brand name", colour: "Colour", own: "Your own colour", desktop: "Desktop", tablet: "Tablet", phone: "Phone", device: "Screen size", full: "Full screen",
    reset: "Reset", download: "Download HTML", prompt: "Copy prompt", copied: "Copied", failed: "Download failed, try again", touch: "Try the page", frame: "Live template", loading: "Preparing",
  },
};
const DEVICES = ["desktop", "tablet", "phone"] as const;
type TemplateWindow = Window & { readAccent?: () => void };

export function TemplateStudio({ locale, id, live, poster, title, brand: defaultBrand, accent: defaultAccent, swatches, prompt, filename, source }: {
  locale: Locale; id: string; live: string; poster: string; title: string; brand: string; accent: string; swatches: string[]; prompt: string; filename: string; source: string;
}) {
  const t = text[locale];
  const frame = useRef<HTMLIFrameElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const [awake, setAwake] = useState(false);
  const [brand, setBrand] = useState("");
  const [accent, setAccent] = useState(defaultAccent);
  const [device, setDevice] = useState<(typeof DEVICES)[number]>("desktop");
  const [note, setNote] = useState<"" | "copied" | "failed" | "busy">("");

  // The poster paints first; the page itself loads right after.
  useEffect(() => {
    const timer = window.setTimeout(() => setMounted(true), 200);
    return () => window.clearTimeout(timer);
  }, []);

  const apply = useCallback(() => {
    const win = frame.current?.contentWindow as TemplateWindow | null | undefined;
    const doc = frame.current?.contentDocument;
    if (!win || !doc?.documentElement) return;
    doc.documentElement.style.setProperty("--accent", accent);
    win.readAccent?.();
    const name = brand.trim() || defaultBrand;
    doc.querySelectorAll("[data-brand]").forEach((el) => {
      if (el.textContent !== name) el.textContent = name;
    });
  }, [accent, brand, defaultBrand]);
  useEffect(() => {
    if (ready) apply();
  }, [ready, apply]);

  const say = (what: typeof note) => {
    setNote(what);
    window.setTimeout(() => setNote(""), 1800);
  };
  const changed = Boolean(brand.trim()) || accent !== defaultAccent;

  const download = async () => {
    setNote("busy");
    try {
      const res = await fetch(live);
      if (!res.ok) throw new Error(String(res.status));
      const file = templateFile(await res.text(), { accent, brand, defaultBrand, source });
      const url = URL.createObjectURL(await bundleTemplate(file, live));
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setNote("");
      track("template_download", { template: id, customised: changed });
    } catch {
      say("failed");
    }
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(templatePrompt(prompt, { accent, brand: brand.trim() || defaultBrand }));
      say("copied");
      track("template_prompt_copy", { template: id, where: "studio" });
    } catch {}
  };
  const full = () => {
    track("template_fullscreen", { template: id });
    const el = stage.current;
    if (el?.requestFullscreen) el.requestFullscreen().catch(() => window.open(live, "_blank"));
    else window.open(live, "_blank");
  };

  return (
    <section className="tp-studio" aria-label={t.frame}>
      <div className="tp-bar">
        <label className="tp-name">
          <span>{t.brand}</span>
          <input value={brand} maxLength={BRAND_MAX} placeholder={defaultBrand} autoComplete="off" spellCheck={false} onChange={(e) => setBrand(e.target.value)} />
        </label>
        <div className="tp-colours" role="group" aria-label={t.colour}>
          {swatches.map((c) => (
            <button key={c} type="button" style={{ background: c }} aria-label={`${t.colour} ${c}`} aria-pressed={accent === c} onClick={() => setAccent(c)} />
          ))}
          <label className="tp-own-colour" data-on={!swatches.includes(accent) || undefined} title={t.own}>
            <span className="sr-only">{t.own}</span>
            <input type="color" value={accent} onChange={(e) => HEX.test(e.target.value) && setAccent(e.target.value.toLowerCase())} />
          </label>
        </div>
        <div className="tp-devices" role="group" aria-label={t.device}>
          {DEVICES.map((d) => (
            <button key={d} type="button" aria-pressed={device === d} onClick={() => setDevice(d)}>{t[d]}</button>
          ))}
        </div>
        <div className="tp-go">
          {changed && <button type="button" className="tp-quiet" onClick={() => { setBrand(""); setAccent(defaultAccent); }}>{t.reset}</button>}
          <button type="button" className="tk-btn" onClick={full}>{t.full}</button>
          <button type="button" className="tk-btn" onClick={copy}>{note === "copied" ? t.copied : t.prompt}</button>
          <button type="button" className="tk-btn tk-btn-primary" onClick={download} disabled={note === "busy"}>{note === "busy" ? t.loading : t.download}</button>
        </div>
      </div>
      <p className="tp-note" role="status">{note === "failed" ? t.failed : ""}</p>
      <div className="tp-stage" ref={stage} data-device={device}>
        <div className="tp-screen">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt={title} width={1280} height={800} fetchPriority="high" data-off={ready || undefined} />
          {mounted && <iframe ref={frame} src={live} title={`${t.frame}: ${title}`} data-ready={ready || undefined} onLoad={() => setReady(true)} />}
          {/* On touch screens the frame would swallow the page's scroll, so it waits for a tap. */}
          {!awake && <button type="button" className="tp-wake" onClick={() => setAwake(true)}><span>{t.touch}</span></button>}
        </div>
      </div>
    </section>
  );
}
