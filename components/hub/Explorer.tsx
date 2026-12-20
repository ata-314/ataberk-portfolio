"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { labels } from "@/content/hub/copy";
import { fold, matches } from "@/lib/hub/fold";
import { useFavorites, useRecent } from "@/lib/hub/store";
import { track } from "@/lib/analytics";

// The list behind every hub (tools, prompts, AI tools, resources): search,
// category and model pills, sort, favourites. All items are in the server's
// HTML as plain links; filtering only hides some of them in the browser, so
// no filter ever becomes an address a crawler could follow.

export type ExplorerItem = {
  key: string;
  href: string;
  title: string;
  description: string;
  category: string; // id
  categoryLabel: string;
  meta?: string; // a short second line (models, maker, kind)
  facets?: string[]; // second filter values (models)
  text: string; // extra words the search should match
  featured?: number;
  published: string;
  preview?: string; // prompts: the opening of the prompt
  copy?: string; // prompts: the text one click copies
  kind?: string; // prompts: video | image | text
  image?: string; // real media only
  size?: "lg";
  file?: { href: string; name: string; format: string }; // resources: the download behind the card
};

type Variant = "cards" | "prompts" | "rows";

const Star = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.8 1-5.9L3.5 9.8l5.9-.8z" strokeLinejoin="round" />
  </svg>
);

export function Explorer({
  locale,
  kind,
  variant,
  items,
  categories,
  facets,
  facetLabel,
  showRecent,
}: {
  locale: Locale;
  kind: string; // storage and analytics name: tools | prompts | ai-tools | resources
  variant: Variant;
  items: ExplorerItem[];
  categories: { id: string; label: string }[];
  facets?: string[];
  facetLabel?: string;
  showRecent?: boolean;
}) {
  const l = labels[locale];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [facet, setFacet] = useState("");
  const [sort, setSort] = useState<"featured" | "newest" | "az">("featured");
  const [onlyFav, setOnlyFav] = useState(false);
  const [copied, setCopied] = useState("");
  const fav = useFavorites(kind);
  const recent = useRecent(kind);
  const deferred = useDeferredValue(query);

  const index = useMemo(() => items.map((i) => ({ item: i, hay: fold(`${i.title} ${i.categoryLabel} ${i.description} ${i.meta ?? ""} ${i.text}`) })), [items]);

  const shown = useMemo(() => {
    const list = index
      .filter(({ item, hay }) =>
        (!category || item.category === category) &&
        (!facet || item.facets?.includes(facet)) &&
        (!onlyFav || fav.list.includes(item.key)) &&
        matches(hay, deferred))
      .map(({ item }) => item);
    if (sort === "newest") return [...list].sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title, locale));
    if (sort === "az") return [...list].sort((a, b) => a.title.localeCompare(b.title, locale));
    return [...list].sort((a, b) => (a.featured ?? 999) - (b.featured ?? 999) || b.published.localeCompare(a.published) || a.title.localeCompare(b.title, locale));
  }, [index, category, facet, onlyFav, fav.list, deferred, sort, locale]);

  // A link may open the list on one category (#c=<category>), e.g. from the menu.
  useEffect(() => {
    const read = () => {
      const c = new URLSearchParams(location.hash.slice(1)).get("c");
      if (c && items.some((i) => i.category === c)) setCategory(c);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [items]);

  // One search event per settled query, never the text of long or personal input.
  const sent = useRef("");
  useEffect(() => {
    const q = deferred.trim();
    if (q.length < 3 || q === sent.current) return;
    const timer = window.setTimeout(() => {
      sent.current = q;
      track("internal_search", { where: kind, query: q.slice(0, 40), results: shown.length });
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [deferred, kind, shown.length]);

  const filtered = Boolean(query || category || facet || onlyFav);
  const clear = () => {
    setQuery("");
    setCategory("");
    setFacet("");
    setOnlyFav(false);
  };
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const i of items) map.set(i.category, (map.get(i.category) ?? 0) + 1);
    return map;
  }, [items]);
  const recentItems = showRecent ? recent.list.map((key) => items.find((i) => i.key === key)).filter((i): i is ExplorerItem => Boolean(i)).slice(0, 5) : [];

  const copy = async (item: ExplorerItem) => {
    if (!item.copy) return;
    try {
      await navigator.clipboard.writeText(item.copy);
      setCopied(item.key);
      window.setTimeout(() => setCopied(""), 1500);
      track("prompt_copy", { prompt: item.key, where: "library" });
    } catch {}
  };

  const favButton = (item: ExplorerItem, className: string) => (
    <button
      type="button"
      className={className}
      aria-pressed={fav.has(item.key)}
      aria-label={`${fav.has(item.key) ? l.favRemove : l.favAdd}: ${item.title}`}
      onClick={() => fav.toggle(item.key)}
    >
      <Star />
    </button>
  );

  return (
    <div>
      <div className="hx-bar" role="search">
        <div className="hx-bar-top">
          <label className="hx-search">
            <span className="sr-only">{l.search}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <circle cx="11" cy="11" r="6.5" />
              <path d="M20 20l-4.2-4.2" strokeLinecap="round" />
            </svg>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={l.searchPlaceholder} maxLength={80} autoComplete="off" enterKeyHint="search" />
          </label>
          {facets && facets.length > 0 && (
            <div className="hx-sort">
              <select value={facet} onChange={(e) => setFacet(e.target.value)} aria-label={facetLabel}>
                <option value="">{facetLabel}: {l.all}</option>
                {facets.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
          )}
          <div className="hx-sort">
            <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label={l.sort}>
              <option value="featured">{l.featured}</option>
              <option value="newest">{l.newest}</option>
              <option value="az">{l.az}</option>
            </select>
          </div>
          <button type="button" className="hx-toggle" aria-pressed={onlyFav} onClick={() => setOnlyFav((v) => !v)}>
            {l.favorites}
            {fav.list.length > 0 && ` · ${fav.list.length}`}
          </button>
        </div>
        <div className="hx-cats" role="group" aria-label={l.category}>
          <button type="button" className="hx-cat" aria-pressed={!category} onClick={() => setCategory("")}>
            {l.all}
            <small>{items.length}</small>
          </button>
          {categories.filter((c) => counts.has(c.id)).map((c) => (
            <button key={c.id} type="button" className="hx-cat" aria-pressed={category === c.id} onClick={() => setCategory(category === c.id ? "" : c.id)}>
              {c.label}
              <small>{counts.get(c.id)}</small>
            </button>
          ))}
        </div>
        <p className="hx-status" aria-live="polite">
          <span>{l.count(shown.length)}</span>
          {filtered && (
            <button type="button" onClick={clear}>{l.clearFilters}</button>
          )}
        </p>
        {recentItems.length > 0 && !filtered && (
          <p className="hx-recent">
            <span>{l.recent}:</span>
            {recentItems.map((i) => (
              <Link key={i.key} href={i.href}>{i.title}</Link>
            ))}
          </p>
        )}
      </div>

      {shown.length === 0 && <p className="hx-empty">{l.noResults}</p>}

      {variant === "cards" && (
        <ul className="hx-grid">
          {shown.map((item) => (
            <li key={item.key} data-size={!filtered && sort === "featured" ? item.size : undefined}>
              <Link href={item.href} className="sub-card hx-card">
                <span className="hx-card-cat">{item.categoryLabel}{item.meta ? ` · ${item.meta}` : ""}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="hx-card-go">{l.open} <span aria-hidden>→</span></span>
              </Link>
              {item.file && (
                <a
                  href={item.file.href}
                  download={item.file.name}
                  className="hx-dl"
                  aria-label={`${l.download}: ${item.title}`}
                  onClick={() => track("resource_download", { resource: item.key, format: item.file!.format, where: "library" })}
                >
                  {l.download}
                  <svg viewBox="0 0 24 24" aria-hidden><path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19.5h14" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
              )}
              {favButton(item, "hx-fav")}
            </li>
          ))}
        </ul>
      )}

      {variant === "prompts" && (
        <ul className="px-grid">
          {shown.map((item) => (
            <li key={item.key}>
              <Link href={item.href} className="px-card" data-kind={item.kind}>
                <div className="px-plate">
                  {item.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.image} alt="" loading="lazy" decoding="async" />
                  ) : (
                    <p aria-hidden>{item.preview}</p>
                  )}
                </div>
                <div className="px-body">
                  <span>{item.categoryLabel}</span>
                  <h3>{item.title}</h3>
                  {item.meta && <p className="px-models">{item.meta}</p>}
                </div>
              </Link>
              <div className="px-acts">
                {item.copy && (
                  <button type="button" className="px-act" onClick={() => copy(item)} aria-label={`${l.copy}: ${item.title}`}>
                    <span aria-live="polite">{copied === item.key ? l.copied : l.copy}</span>
                  </button>
                )}
                {favButton(item, "px-act")}
              </div>
            </li>
          ))}
        </ul>
      )}

      {variant === "rows" && (
        <ul className="dx-list">
          {shown.map((item) => (
            <li key={item.key}>
              <Link href={item.href} className="dx-row">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span>{item.categoryLabel}{item.meta ? ` · ${item.meta}` : ""}</span>
              </Link>
              {favButton(item, "hx-fav")}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
