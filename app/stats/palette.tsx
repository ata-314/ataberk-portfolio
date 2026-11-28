"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { RANGES } from "./lib/range";
import { Ico, NAV, applyTheme, type Icon } from "./ui";

// ⌘K: jump to any page, switch period or theme, or find a person by name, city,
// personal link or message (searched on the server, /stats/ara).

type Hit = { kind: string; label: string; detail: string; href: string };
type Entry = { group: string; label: string; detail?: string; icon?: Icon; run: () => void };

const fold = (s: string) => s.toLocaleLowerCase("tr").normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");

export function Palette() {
  const router = useRouter();
  const path = usePathname();
  const sp = useSearchParams();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const show = () => { setQ(""); setHits([]); setSel(0); setOpen(true); };
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => { if (!o) { setQ(""); setHits([]); setSel(0); } return !o; });
      } else if (e.key === "Escape") setOpen(false);
    };
    addEventListener("keydown", key);
    addEventListener("sx-palette", show);
    return () => { removeEventListener("keydown", key); removeEventListener("sx-palette", show); };
  }, []);
  useEffect(() => {
    if (open) requestAnimationFrame(() => input.current?.focus());
  }, [open]);
  useEffect(() => {
    if (!open || q.trim().length < 2) return;
    const c = new AbortController();
    const t = setTimeout(() => {
      fetch(`/stats/ara?q=${encodeURIComponent(q.trim())}`, { signal: c.signal })
        .then((r) => (r.ok ? r.json() : []))
        .then((h: Hit[]) => { setHits(h); setSel(0); })
        .catch(() => {});
    }, 140);
    return () => { clearTimeout(t); c.abort(); };
  }, [q, open]);

  const entries = useMemo(() => {
    const keep = new URLSearchParams();
    for (const k of ["r", "g"]) { const v = sp.get(k); if (v) keep.set(k, v); }
    const qs = keep.size ? `?${keep}` : "";
    const go = (href: string) => () => { setOpen(false); router.push(href); };
    const list: Entry[] = [
      ...NAV.flatMap((g) => g.items.map((n) => ({ group: "Sayfalar", label: n.label, icon: n.icon, run: go(n.href + qs) }))),
      ...RANGES.map((r) => ({
        group: "Dönem", label: `Dönem: ${r.label}`, run: () => {
          const p = new URLSearchParams(sp.toString()); p.set("r", r.key); p.delete("g"); p.delete("gun");
          setOpen(false); router.push(`${path}?${p}`);
        },
      })),
      { group: "Görünüm", label: "Koyu görünüm", run: () => { applyTheme("dark"); setOpen(false); } },
      { group: "Görünüm", label: "Açık görünüm", run: () => { applyTheme("light"); setOpen(false); } },
      { group: "Dışa aktar", label: "Ziyaretçileri CSV olarak indir", run: () => {
        setOpen(false);
        const a = document.createElement("a");
        a.href = `/stats/ziyaretciler/indir${qs}`;
        a.click();
      } },
    ];
    const f = fold(q.trim());
    const filtered = f ? list.filter((e) => fold(e.label).includes(f)) : list.filter((e) => e.group === "Sayfalar");
    const found: Entry[] = (q.trim().length < 2 ? [] : hits).map((h) => ({ group: h.kind, label: h.label, detail: h.detail, icon: h.kind === "Mesaj" ? "inbox" : h.kind === "Link" ? "link" : "people", run: go(h.href) }));
    return [...found, ...filtered];
  }, [q, hits, sp, path, router]);

  if (!open) return null;

  let last = "";
  return (
    <div className="cmd-back" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="cmd" role="dialog" aria-label="Ara veya git">
        <input
          ref={input}
          value={q}
          placeholder="Kişi, şehir, link, mesaj ya da sayfa ara…"
          onChange={(e) => { setQ(e.target.value); setSel(0); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(entries.length - 1, s + 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
            if (e.key === "Enter") entries[sel]?.run();
          }}
        />
        <ul role="listbox">
          {entries.length === 0 && <li className="hd">Sonuç yok.</li>}
          {entries.map((e, k) => {
            const head = e.group !== last ? e.group : null;
            last = e.group;
            return (
              <li key={k} role="option" aria-selected={k === sel} onMouseEnter={() => setSel(k)}>
                {head && <div className="hd">{head}</div>}
                <a href="#" onClick={(ev) => { ev.preventDefault(); e.run(); }}>
                  {e.icon ? <Ico name={e.icon} /> : <span style={{ width: 18 }} />}
                  {e.label}
                  {e.detail && <small>{e.detail}</small>}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="foot"><span>↑↓ seç</span><span>↵ aç</span><span>esc kapat</span></div>
      </div>
    </div>
  );
}
