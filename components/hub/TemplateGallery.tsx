"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { fold, matches } from "@/lib/hub/fold";
import { useFavorites } from "@/lib/hub/store";
import { labels } from "@/content/hub/copy";
import { GlImage } from "@/components/work/GlImage";
import { CodeRain } from "@/components/sections/CodeRain";

type Filter = { id: string; label: string };
type GalleryItem = {
  key: string;
  href: string;
  live: string;
  poster: string;
  openLive?: boolean;
  name: string;
  title: string;
  description: string;
  accent: string;
  category: string;
  categoryLabel: string;
  tone: string;
  toneLabel: string;
};

const WIDTH = 1280;

function Preview({ item, featured = false }: { item: GalleryItem; featured?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [on, setOn] = useState(false);
  const [ready, setReady] = useState(false);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const el = box.current;
    const card = el?.closest<HTMLElement>(".tp-card, .tp-reel .tp-shot-link, .tp-quick .tp-shot-link");
    if (!el || !card || !matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const enter = () => {
      timer = window.setTimeout(() => setOn(true), 320);
    };
    const leave = () => {
      window.clearTimeout(timer);
      setOn(false);
      setReady(false);
    };
    const resize = new ResizeObserver(() => setScale(el.clientWidth / WIDTH));
    resize.observe(el);
    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointerleave", leave);
    return () => {
      window.clearTimeout(timer);
      resize.disconnect();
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
    <div className={featured ? "tp-cover" : "tp-shot"} ref={box}>
      {featured ? <Poster item={item} priority /> : <GlImage srcs={[item.poster]} intro alt={item.title} fit="top" />}
      {on && (
        <iframe ref={frame} src={item.live} title="" aria-hidden tabIndex={-1} data-ready={ready || undefined} onLoad={() => setReady(true)} style={{ transform: `scale(${scale})` }} />
      )}
    </div>
  );
}

function Seg({ label, items, value, onChange }: { label: string; items: Filter[]; value: string; onChange: (id: string) => void }) {
  return (
    <div className="tp-seg" role="group" aria-label={label}>
      {items.map((c) => (
        <button key={c.id || "all"} type="button" aria-pressed={value === c.id} onClick={() => onChange(c.id)}>{c.label}</button>
      ))}
    </div>
  );
}

function Poster({ item, priority }: { item: GalleryItem; priority?: boolean }) {
  // Use the same local still as the grid, without another WebGL context.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={item.poster} alt={item.title} width={1280} height={800} draggable={false} fetchPriority={priority ? "high" : "auto"} />;
}

const icons = {
  ring: "M2 12a10 4 0 1 0 20 0 10 4 0 1 0-20 0Zm0 0v4c0 5 20 5 20 0v-4",
  globe: "M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0Zm0 0h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z",
  close: "M5 5l14 14M19 5 5 19",
  drag: "M2 12h20M6 8l-4 4 4 4m12-8 4 4-4 4",
  pause: "M9 5v14m6-14v14",
  play: "M6 4v16l13-8Z",
  bookmark: "M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5",
  right: "M4 12h16m-7-7 7 7-7 7",
  down: "M12 4v16m-7-7 7 7 7-7",
  open: "M5 19 19 5M6 5h13v13",
  edit: "m4 16 12-12a2.83 2.83 0 0 1 4 4L8 20l-5 1 1-5Zm10-10 4 4",
};
function Icon({ name }: { name: keyof typeof icons }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={icons[name]} /></svg>;
}

function Caption({ item, tr }: { item: GalleryItem; tr: boolean }) {
  const edit = tr ? "Düzenle ve indir" : "Edit and download";
  return (
    <div className="tp-meta">
      <span className="tp-initial" aria-hidden style={{ color: item.accent }}>{item.name[0]}</span>
      <div>
        <h3><a href={item.openLive ? item.live : item.href}>{item.name}</a></h3>
        <p>{item.categoryLabel} · {item.toneLabel}</p>
      </div>
      <Link href={item.href} className="tp-edit" title={edit} aria-label={item.name + " — " + edit}>
        <Icon name="edit" /><span>{tr ? "Düzenle" : "Edit"}<span>{tr ? " ve indir" : " and download"}</span></span>
      </Link>
    </div>
  );
}

function Showcase({ items, tr }: { items: GalleryItem[]; tr: boolean }) {
  const [index, setIndex] = useState(0);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const current = items[index];
  const move = (delta: number) => setIndex((i) => (i + delta + items.length) % items.length);
  const prev = tr ? "Önceki şablon" : "Previous template";
  const next = tr ? "Sonraki şablon" : "Next template";

  return (
    <section className="tp-reel" aria-labelledby="tp-featured"
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        // A side preview swaps its button for a link when it becomes active.
        event.currentTarget.querySelector<HTMLButtonElement>(".tp-controls [aria-current=true]")?.focus({ preventScroll: true });
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <h2 id="tp-featured" className="sr-only">{tr ? "Öne çıkan şablonlar" : "Featured templates"}</h2>
      <div className="tp-track"
        onDragStart={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          swiped.current = false;
          gesture.current = e.isPrimary && e.button === 0 ? { x: e.clientX, y: e.clientY } : null;
        }}
        onPointerMove={(e) => {
          if (gesture.current && Math.abs(e.clientX - gesture.current.x) > 10) e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerCancel={() => { gesture.current = null; }}
        onPointerUp={(e) => {
          if (!gesture.current) return;
          const dx = e.clientX - gesture.current.x;
          const dy = e.clientY - gesture.current.y;
          gesture.current = null;
          if (Math.abs(dx) <= Math.max(38, Math.abs(dy))) return;
          swiped.current = true;
          move(dx < 0 ? 1 : -1);
        }}
        onClickCapture={(e) => {
          if (!swiped.current || !e.detail) return;
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        {[-1, 0, 1].map((offset) => {
          const item = items[(index + offset + items.length) % items.length];
          return (
            <div className="tp-slide" key={item.key} data-offset={offset}>
              {offset === 0 ? (
                <a className="tp-shot-link" href={item.live} aria-label={item.name + (tr ? " — Canlı dene" : " — Try live")}>
                  <Preview item={item} featured />
                  <span className="tp-pick">{tr ? "Öne çıkan" : "Featured"}</span>
                  <span className="tp-launch"><Icon name="open" /></span>
                </a>
              ) : (
                <button type="button" className="tp-side" onClick={() => move(offset)} aria-label={(offset < 0 ? prev : next) + " — " + item.name}>
                  <Poster item={item} />
                  <span><Icon name="right" /></span>
                </button>
              )}
            </div>
          );
        })}
      </div>
      <div aria-live="polite" aria-atomic="true"><Caption item={current} tr={tr} /></div>
      <div className="tp-controls">
        <button type="button" aria-label={prev} onClick={() => move(-1)}><Icon name="right" /></button>
        {items.map((item, i) => (
          <button key={item.key} type="button" aria-label={item.name} aria-current={index === i} onClick={() => setIndex(i)}><span /></button>
        ))}
        <button type="button" aria-label={next} onClick={() => move(1)}><Icon name="right" /></button>
      </div>
    </section>
  );
}

function OrbitHero({ items, tr, browse, categories, languages }: {
  items: GalleryItem[];
  tr: boolean;
  browse: () => void;
  categories: number;
  languages: number;
}) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof import("./template-orbit").createOrbit> | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const hint = useRef<HTMLSpanElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">("loading");
  const [globe, setGlobe] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  const [detail, setDetail] = useState<number | null>(null);
  const current = items[index];
  const selected = detail === null ? null : items[detail];
  const prev = tr ? "Önceki şablon" : "Previous template";
  const next = tr ? "Sonraki şablon" : "Next template";
  const pause = playing ? (tr ? "Dönüşü durdur" : "Pause rotation") : (tr ? "Döndür" : "Rotate");
  const open = (i: number) => {
    setDetail(i);
    scene.current?.pause(true);
    dialog.current?.showModal();
  };

  useEffect(() => {
    const el = canvas.current;
    const area = root.current;
    if (!el || !area) return;
    let cancelled = false;
    function failed() {
      if (cancelled) return;
      setStatus("fallback");
      scene.current?.dispose();
      scene.current = null;
    }
    import("./template-orbit").then(({ createOrbit }) => {
      if (cancelled) return;
      scene.current = createOrbit(el, area, items, {
        ready: () => setStatus("ready"), failed, select: setIndex, open, mode: setGlobe, playing: setPlaying,
        point: (index, x = 0, y = 0) => {
          const label = hint.current;
          if (!label) return;
          label.hidden = index === null;
          if (index === null) return;
          const name = items[index].name;
          if (label.textContent !== name) label.textContent = name;
          const left = Math.max(8, Math.min(x + 14, el.clientWidth - label.offsetWidth - 12));
          label.style.transform = "translate(" + left + "px," + Math.max(0, y - 52) + "px)";
        },
      });
    }).catch(failed);
    return () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, [items]);

  useEffect(() => {
    if (detail !== null) dialog.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [detail]);

  const fallback = status === "fallback";
  return (
    <section className="tp-orbit" ref={root} data-state={status} data-globe={globe && !fallback ? "" : undefined}
      aria-labelledby="orbit-heading"
      onKeyDown={(e) => {
        if (detail !== null || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
        if (fallback) return;
        e.preventDefault();
        scene.current?.step(e.key === "ArrowLeft" ? -1 : 1);
      }}>
      <div className="tp-stage-wrap">
        <header className="tp-intro">
          <div className="tp-intro-copy">
            <p className="tp-edition">
              {items.length} {tr ? "şablon" : "templates"} <i /> {categories} {tr ? "sektör" : "industries"} <i /> {languages} {tr ? "dil" : "languages"}
            </p>
            <h1 id="orbit-heading">{tr ? "Ücretsiz site şablonları" : "Free website templates"}<span>.</span></h1>
            <p className="tp-subtitle">{tr ? "Canlı dene, markana uyarla ve tek HTML dosyası olarak indir." : "Try a live demo, make it yours and download a single HTML file."}</p>
          </div>
          <div className="tp-view">
            {!fallback && (
              <div role="group" aria-label={tr ? "3D görünüm" : "3D view"}>
                <button type="button" aria-pressed={!globe} onClick={() => scene.current?.mode(false)}><Icon name="ring" />{tr ? "Halka" : "Ring"}</button>
                <button type="button" aria-pressed={globe} onClick={() => scene.current?.mode(true)}><Icon name="globe" />{tr ? "Küre" : "Globe"}</button>
              </div>
            )}
            <button type="button" className="tp-browse" onClick={browse}>{tr ? "Tüm şablonlar" : "All templates"} <Icon name="down" /></button>
          </div>
        </header>
        {fallback ? <Showcase items={items} tr={tr} /> : (
          <>
            <canvas ref={canvas} className="tp-orbit-canvas" aria-hidden />
            <span ref={hint} hidden aria-hidden className="tp-orbit-hint" />
            {status === "loading" && <div className="tp-loading"><Poster item={current} priority /></div>}
            <div className="tp-orbit-bar">
              <div className="tp-drag-note"><Icon name="drag" />{tr ? "Sürükle ve bir kart seç" : "Drag and select a card"}</div>
              <div className="tp-picker">
                <button type="button" className="tp-round" aria-label={prev} onClick={() => scene.current?.step(-1)}><Icon name="right" /></button>
                <button type="button" className="tp-selected" onClick={() => open(index)}>
                  <small>{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</small>
                  <span>{current.name} <Icon name="open" /></span>
                </button>
                <button type="button" className="tp-round" aria-label={next} onClick={() => scene.current?.step(1)}><Icon name="right" /></button>
              </div>
              <button type="button" className="tp-round tp-pause" title={pause} aria-label={pause} onClick={() => scene.current?.play(!playing)}>
                <Icon name={playing ? "pause" : "play"} />
              </button>
            </div>
          </>
        )}
      </div>
      <dialog className="tp-quick" ref={dialog} aria-labelledby="tp-detail-name"
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        onClose={() => { setDetail(null); scene.current?.pause(false); }}>
        {selected && (
          <article>
            <div className="tp-quick-head">
              <div>
                <p>{selected.categoryLabel} · {selected.toneLabel}</p>
                <h2 id="tp-detail-name">{selected.name}</h2>
              </div>
              <button type="button" className="tp-round" aria-label={tr ? "Kapat" : "Close"} onClick={() => dialog.current?.close()}><Icon name="close" /></button>
            </div>
            <a className="tp-shot-link" href={selected.live} aria-label={selected.title}><Preview item={selected} featured /></a>
            <div className="tp-quick-footer">
              <p>{selected.description}</p>
              <div>
                <a className="tp-browse" href={selected.live}>{tr ? "Canlı dene" : "Try live"} <Icon name="open" /></a>
                <Link className="tp-customize" href={selected.href}><Icon name="edit" />{tr ? "Düzenle ve indir" : "Edit and download"}</Link>
              </div>
            </div>
          </article>
        )}
      </dialog>
    </section>
  );
}

export function TemplateGallery({ locale, languages, items, categories, tones, cta }: {
  locale: Locale;
  languages: number;
  items: GalleryItem[];
  categories: Filter[];
  tones: Filter[];
  cta: { href: string; title: string; text: string; go: string };
}) {
  const l = labels[locale];
  const tr = locale === "tr";
  const [category, setCategory] = useState("");
  const [tone, setTone] = useState("");
  const [query, setQuery] = useState("");
  const [onlyFav, setOnlyFav] = useState(false);
  const fav = useFavorites("templates");
  const gallery = useRef<HTMLElement>(null);
  const shown = items.filter((i) =>
    (!category || i.category === category) && (!tone || i.tone === tone) && (!onlyFav || fav.has(i.key)) &&
    matches(fold([i.name, i.title, i.categoryLabel, i.toneLabel, i.description].join(" ")), query)
  );
  const filtered = Boolean(category || tone || query.trim() || onlyFav);
  const clear = () => { setCategory(""); setTone(""); setQuery(""); setOnlyFav(false); };
  const search = tr ? "Şablon veya sektör ara" : "Search templates";
  const input = <label className="tp-search">
    <Icon name="search" />
    <input type="search" aria-label={search} value={query} onChange={(e) => setQuery(e.target.value)} placeholder={search} maxLength={80} autoComplete="off" />
  </label>;
  // Keep the same scene mounted while the search and favourites change.
  const picks = useMemo(() => [
    ...items.filter((i) => i.key === "ares"),
    ...items.filter((i) => i.key !== "ares" && i.key !== "soda"),
    ...items.filter((i) => i.key === "soda"),
  ], [items]);
  return (
    <>
      {picks.length >= 3 && <OrbitHero items={picks} tr={tr} categories={categories.length} languages={languages}
        browse={() => {
          gallery.current?.focus({ preventScroll: true });
          gallery.current?.scrollIntoView({ block: "start" });
        }}
      />}
      <section ref={gallery} className="tp-catalogue" tabIndex={-1} aria-labelledby="tp-all">
        <div className="tp-heading">
          <h2 id="tp-all">{tr ? "Tüm şablonlar" : "All templates"} <sup aria-live="polite">{shown.length}</sup></h2>
          {input}
          <button className="tp-favs" type="button" aria-pressed={onlyFav} onClick={() => setOnlyFav(!onlyFav)}>
            <Icon name="bookmark" />{l.favorites} <span>{items.filter(i => fav.has(i.key)).length}</span>
          </button>
        </div>
        <div className="tp-filterbar">
          <Seg label={tr ? "Sektör" : "Industry"} items={[{ id: "", label: l.all }, ...categories]} value={category} onChange={setCategory} />
          <Seg label={tr ? "Renk tonu" : "Tone"} items={[{ id: "", label: tr ? "Hepsi" : "Any" }, ...tones.filter((t) => items.some((i) => i.tone === t.id))]} value={tone} onChange={setTone} />
        </div>
        {!shown.length && (
          <p className="hx-empty">
            {onlyFav && !fav.list.length ? (tr ? "Henüz favorilerine şablon eklemedin." : "You haven’t saved any templates yet.") : l.noResults}{" "}
            <button type="button" className="text-lime" onClick={clear}>{l.clearFilters}</button>
          </p>
        )}
        <ul className="tp-grid" id="tp-results">
          {shown.map((item) => (
            <li key={item.key} className="tp-card">
              <a href={item.openLive ? item.live : item.href} className="tp-shot-link" aria-label={item.name}>
                <Preview item={item} />
              </a>
              <button type="button" className="tp-bookmark" aria-pressed={fav.has(item.key)} onClick={() => fav.toggle(item.key)}
                aria-label={(fav.has(item.key) ? l.favRemove : l.favAdd) + " — " + item.name}>
                <Icon name="bookmark" />
              </button>
              <div className="tp-acts">
                <a href={item.live} className="tp-act">{tr ? "Canlı dene" : "Try it live"} <Icon name="open" /></a>
              </div>
              <Caption item={item} tr={tr} />
            </li>
          ))}
          {!filtered && (
            <li>
              <Link href={cta.href} className="tp-own" data-track="cta_click" data-track-where="templates-hub">
                <CodeRain className="tp-own-rain" />
                <span className="tp-own-copy">
                  <strong>{cta.title}</strong>
                  <span>{cta.text}</span>
                </span>
                <em>{cta.go} <span aria-hidden>→</span></em>
              </Link>
            </li>
          )}
        </ul>
      </section>
    </>
  );
}
