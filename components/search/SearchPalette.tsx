"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { fold, score } from "@/lib/hub/fold";
import { useStored } from "@/lib/hub/store";
import { track } from "@/lib/analytics";
import "./search.css";

// Site search (Cmd/Ctrl+K, or the nav's search button): every page of content
// from one static index (/search-index/<locale>), fetched on first open and
// ranked in the browser. Folded matching, so Turkish letters and a typo do not
// hide a result. Recent searches stay on this device.

type Row = { t: string; h: string; n: string; d: string; c: string; a: string; b: string };

const TYPES: Record<string, [string, string]> = {
  tool: ["Araç", "Tool"], prompt: ["Prompt", "Prompt"], "ai-tool": ["Yapay zekâ aracı", "AI tool"], comparison: ["Karşılaştırma", "Comparison"],
  resource: ["Kaynak", "Resource"], template: ["Site şablonu", "Website template"], article: ["Yazı", "Article"], service: ["Hizmet", "Service"], work: ["Proje", "Project"], film: ["Film", "Film"],
};
// Order of the groups when nothing is typed yet, and the tie-break after score.
const ORDER = ["tool", "template", "service", "work", "prompt", "article", "ai-tool", "comparison", "film", "resource"];

const copy = {
  tr: {
    label: "Sitede ara", placeholder: "Araç, prompt, yazı, proje ara", empty: "Sonuç yok. Başka bir kelime dene.", loading: "Dizin yükleniyor",
    failed: "Arama dizini yüklenemedi. Bağlantını kontrol edip yeniden dene.", recent: "Son aramalar", clear: "Temizle", start: "Öne çıkanlar",
    hint: "↑↓ gez · Enter aç · Esc kapat", close: "Kapat", results: (n: number) => `${n} sonuç`,
  },
  en: {
    label: "Search the site", placeholder: "Search tools, prompts, articles, projects", empty: "No results. Try another word.", loading: "Loading the index",
    failed: "The search index could not be loaded. Check your connection and try again.", recent: "Recent searches", clear: "Clear", start: "Start here",
    hint: "↑↓ move · Enter open · Esc close", close: "Close", results: (n: number) => `${n} result${n === 1 ? "" : "s"}`,
  },
};

const cache = new Map<Locale, Row[]>();

export default function SearchPalette({ locale, onClose }: { locale: Locale; onClose: () => void }) {
  const c = copy[locale];
  const router = useRouter();
  const [rows, setRows] = useState<Row[] | null>(cache.get(locale) ?? null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [recent, setRecent] = useStored<string[]>("search:recent", []);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (rows) return;
    let alive = true;
    fetch(`/search-index/${locale}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: Row[]) => {
        cache.set(locale, data);
        if (alive) setRows(data);
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [locale, rows]);

  // The page behind stays put, and focus returns to where it was.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.dataset.menuOpen = "true";
    input.current?.focus();
    track("search_open", {});
    return () => {
      document.body.style.overflow = overflow;
      delete document.documentElement.dataset.menuOpen;
      before?.focus?.();
    };
  }, []);

  const q = query.trim();
  const results = useMemo(() => {
    if (!rows) return [];
    if (!q) return ORDER.flatMap((t) => rows.filter((r) => r.t === t).slice(0, t === "tool" ? 4 : 2)).slice(0, 10);
    return rows
      .map((r) => ({ r, s: score(r.a, r.b, q) }))
      .filter((x) => x.s > 0)
      .sort((x, y) => y.s - x.s || ORDER.indexOf(x.r.t) - ORDER.indexOf(y.r.t) || x.r.n.localeCompare(y.r.n, locale))
      .slice(0, 24)
      .map((x) => x.r);
  }, [rows, q, locale]);

  const remember = () => {
    if (q.length < 2) return;
    setRecent([q, ...recent.filter((x) => fold(x) !== fold(q))].slice(0, 6));
  };
  const open = (row: Row, position: number) => {
    remember();
    // The words typed are not sent: only that a search led somewhere.
    track("search_select", { type: row.t, position, length: q.length });
    onClose();
    router.push(row.h);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!results.length) return;
      const next = (active + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
      setActive(next);
      list.current?.querySelector<HTMLElement>(`[data-i="${next}"]`)?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      open(results[active], active);
    } else if (e.key === "Tab") {
      // Focus stays inside the dialog.
      const items = panel.current?.querySelectorAll<HTMLElement>("input, button, a[href]");
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <div className="sp-veil" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={panel} className="sp-panel liquid-glass liquid-glass-dense" role="dialog" aria-modal="true" aria-label={c.label} onKeyDown={onKey}>
        <div className="sp-field">
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M13 13l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            ref={input}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder={c.placeholder}
            aria-label={c.label}
            role="combobox"
            aria-expanded="true"
            aria-controls="sp-results"
            aria-activedescendant={results[active] ? `sp-r-${active}` : undefined}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="search"
          />
          <button type="button" className="sp-close" onClick={onClose}>{c.close}</button>
        </div>

        {!q && recent.length > 0 && (
          <div className="sp-recent">
            <span>{c.recent}</span>
            {recent.map((r) => (
              <button key={r} type="button" onClick={() => { setQuery(r); setActive(0); input.current?.focus(); }}>{r}</button>
            ))}
            <button type="button" className="sp-clear" onClick={() => setRecent([])}>{c.clear}</button>
          </div>
        )}

        <div ref={list} id="sp-results" className="sp-results" role="listbox" aria-label={q ? c.results(results.length) : c.start}>
          {failed ? (
            <p className="sp-note" role="alert">{c.failed}</p>
          ) : !rows ? (
            <p className="sp-note" role="status">{c.loading}</p>
          ) : results.length === 0 ? (
            <p className="sp-note" role="status">{c.empty}</p>
          ) : (
            <>
              {!q && <p className="sp-head">{c.start}</p>}
              {results.map((r, i) => (
                <a
                  key={r.h}
                  id={`sp-r-${i}`}
                  data-i={i}
                  href={r.h}
                  role="option"
                  aria-selected={i === active}
                  className="sp-row"
                  tabIndex={-1}
                  onMouseMove={() => i !== active && setActive(i)}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                    e.preventDefault();
                    open(r, i);
                  }}
                >
                  <span className="sp-row-main">
                    <span className="sp-row-title">{r.n}</span>
                    <span className="sp-row-desc">{r.d}</span>
                  </span>
                  <span className="sp-row-type">{(TYPES[r.t] ?? [r.t, r.t])[locale === "tr" ? 0 : 1]}</span>
                </a>
              ))}
            </>
          )}
        </div>
        <p className="sp-foot" aria-hidden="true">
          <span>{c.hint}</span>
          {q && rows && <span>{c.results(results.length)}</span>}
        </p>
        <p className="sr-only" role="status" aria-live="polite">{q && rows ? c.results(results.length) : ""}</p>
      </div>
    </div>
  );
}
