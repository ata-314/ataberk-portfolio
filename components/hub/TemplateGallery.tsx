"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { labels } from "@/content/hub/copy";

// The gallery of templates. Every card is a plain link with its poster in the
// server's HTML; resting a mouse on one runs the real page inside the card and
// scrolls it slowly down, so the motion is seen before the click.

export type GalleryItem = { key: string; href: string; live: string; poster: string; name: string; title: string; category: string; categoryLabel: string; tone: string };
const WIDTH = 1280;

function Preview({ item, first }: { item: GalleryItem; first: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [on, setOn] = useState(false);
  const [ready, setReady] = useState(false);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const el = box.current;
    const card = el?.closest("a");
    if (!el || !card || !matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const enter = () => {
      timer = window.setTimeout(() => {
        setScale(el.clientWidth / WIDTH);
        setOn(true);
      }, 260);
    };
    const leave = () => {
      window.clearTimeout(timer);
      setOn(false);
      setReady(false);
    };
    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointerleave", leave);
    return () => {
      window.clearTimeout(timer);
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointerleave", leave);
    };
  }, []);

  // Let each demo show its signature interaction before the scrolling preview.
  useEffect(() => {
    if (!ready) return;
    const win = frame.current?.contentWindow;
    let raf = 0;
    if (!win) return;
    const preview = window.setTimeout(() => win.dispatchEvent(new Event("gallerypreview")), 1100);
    const start = performance.now() + 3900;
    const step = (now: number) => {
      if (now > start) {
        if (win.document.querySelector("dialog[open]")) return;
        win.scrollTo({ top: (now - start) * 0.18, behavior: "instant" });
        if (win.innerHeight + win.scrollY >= win.document.documentElement.scrollHeight - 1) return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      window.clearTimeout(preview);
      cancelAnimationFrame(raf);
    };
  }, [ready]);

  return (
    <div className="tp-shot" ref={box}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.poster} alt={item.title} width={1280} height={800} loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} decoding="async" />
      {on && (
        <iframe ref={frame} src={item.live} title="" aria-hidden tabIndex={-1} data-ready={ready || undefined} onLoad={() => setReady(true)} style={{ transform: `scale(${scale})` }} />
      )}
    </div>
  );
}

export function TemplateGallery({ locale, items, categories, tones, cta }: {
  locale: Locale;
  items: GalleryItem[];
  categories: { id: string; label: string }[];
  tones: { id: string; label: string }[];
  cta: { href: string; title: string; text: string; go: string };
}) {
  const l = labels[locale];
  const [category, setCategory] = useState("");
  const [tone, setTone] = useState("");
  const shown = useMemo(() => items.filter((i) => (!category || i.category === category) && (!tone || i.tone === tone)), [items, category, tone]);
  const filtered = Boolean(category || tone);
  const n = (key: "category" | "tone", id: string) => items.filter((i) => i[key] === id).length;
  return (
    <div>
      <div className="tp-filters">
        <div className="hx-cats" role="group" aria-label={locale === "tr" ? "Sektör" : "Industry"}>
          <button type="button" className="hx-cat" aria-pressed={!category} onClick={() => setCategory("")}>{l.all}<small>{items.length}</small></button>
          {categories.map((c) => (
            <button key={c.id} type="button" className="hx-cat" aria-pressed={category === c.id} onClick={() => setCategory(category === c.id ? "" : c.id)}>{c.label}<small>{n("category", c.id)}</small></button>
          ))}
        </div>
        <div className="hx-cats" role="group" aria-label={locale === "tr" ? "Renk tonu" : "Tone"}>
          {tones.map((c) => (
            <button key={c.id} type="button" className="hx-cat" aria-pressed={tone === c.id} onClick={() => setTone(tone === c.id ? "" : c.id)}>{c.label}<small>{n("tone", c.id)}</small></button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{l.count(shown.length)}</p>
      {shown.length === 0 && (
        <p className="hx-empty">
          {l.noResults}{" "}
          <button type="button" className="text-lime" onClick={() => { setCategory(""); setTone(""); }}>{l.clearFilters}</button>
        </p>
      )}
      <ul className="tp-grid" data-filtered={filtered || undefined}>
        {shown.map((item, i) => (
          <li key={item.key}>
            <Link href={item.href} className="tp-card">
              <Preview item={item} first={i < 2} />
              <span className="tp-cap"><strong>{item.name}</strong><span>{item.categoryLabel}</span></span>
            </Link>
          </li>
        ))}
        {!filtered && (
          <li>
            <Link href={cta.href} className="tp-own" data-track="cta_click" data-track-where="templates-hub">
              <strong>{cta.title}</strong>
              <span>{cta.text}</span>
              <em>{cta.go} <span aria-hidden>→</span></em>
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}
