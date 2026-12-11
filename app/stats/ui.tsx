"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useActionState, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createLink, signIn, signOut } from "./actions";
import { GROUPS, RANGES } from "./lib/range";

// Client pieces of the dashboard: the shell (sidebar, page head, theme), motion helpers
// and the small forms.

export const linkFor = (slug: string) => `https://ataberksoylu.com/${slug}`;
const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

const I = {
  home: <path d="M4 11.5 12 5l8 6.5V20h-5v-5h-6v5H4z" />,
  live: <><circle cx="12" cy="12" r="2.2" /><path d="M7.8 16.2a6 6 0 0 1 0-8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 19a10 10 0 0 1 0-14M19 5a10 10 0 0 1 0 14" /></>,
  traffic: <path d="M4 18 10 12l4 4 6-8M15 8h5v5" />,
  geo: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.6 3.6 5.4 3.6 8.5s-1.1 5.9-3.6 8.5c-2.5-2.6-3.6-5.4-3.6-8.5s1.1-5.9 3.6-8.5Z" /></>,
  people: <><circle cx="9" cy="8.5" r="3" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.8a3 3 0 0 1 0 5.4M17.5 14.2A5.5 5.5 0 0 1 20.5 19" /></>,
  pages: <><rect x="5" y="3.5" width="14" height="17" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></>,
  touch: <path d="m9 9 10 4-4 1.6L13 19zM5 3v3M3 5h3M8 4.5l1.5 1.5M4.5 8 6 9.5" />,
  speed: <><path d="M4.5 16a8 8 0 1 1 15 0" /><path d="m12 13 3.5-4.5" /><circle cx="12" cy="13.5" r="1.3" /></>,
  funnel: <path d="M4 5h16l-6 7.5V19l-4-1.8v-4.7z" />,
  inbox: <path d="M4 13h4l1.5 2.5h5L16 13h4M4 13l2-7.5h12L20 13v6H4z" />,
  link: <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />,
  game: <><rect x="6" y="3.5" width="12" height="17" rx="2" transform="rotate(-8 12 12)" /><path d="M10 9.5h4M10 13h4M10 16.5h2" transform="rotate(-8 12 12)" /></>,
  ab: <><rect x="3.5" y="5" width="7.5" height="14" rx="1.5" /><rect x="13" y="5" width="7.5" height="14" rx="1.5" /><path d="M5.8 15l1.45-5.5L8.7 15M6.3 13.3h1.9M15.3 9.5h1.7a1.3 1.3 0 0 1 0 2.6h-1.7zM15.3 12.1h2a1.4 1.4 0 0 1 0 2.9h-2z" /></>,
  heat: <><rect x="4" y="3.5" width="16" height="17" rx="2" /><circle cx="10" cy="10" r="2.6" /><circle cx="15" cy="15.5" r="1.6" /></>,
};
export type Icon = keyof typeof I;
export const Ico = ({ name }: { name: Icon }) => <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">{I[name]}</svg>;

export const NAV: { group: string; items: { href: string; label: string; icon: Icon }[] }[] = [
  { group: "", items: [
    { href: "/stats", label: "Genel bakış", icon: "home" },
    { href: "/stats/canli", label: "Canlı", icon: "live" },
  ] },
  { group: "Kitle", items: [
    { href: "/stats/trafik", label: "Trafik kaynakları", icon: "traffic" },
    { href: "/stats/konum", label: "Konum", icon: "geo" },
    { href: "/stats/ziyaretciler", label: "Ziyaretçiler", icon: "people" },
  ] },
  { group: "Davranış", items: [
    { href: "/stats/sayfalar", label: "Sayfalar", icon: "pages" },
    { href: "/stats/haritalar", label: "Tıklama ve kaydırma", icon: "heat" },
    { href: "/stats/ab", label: "A/B testi", icon: "ab" },
    { href: "/stats/etkilesim", label: "Etkileşim", icon: "touch" },
    { href: "/stats/performans", label: "Hız ve cihaz", icon: "speed" },
  ] },
  { group: "Dönüşüm", items: [
    { href: "/stats/donusum", label: "Dönüşüm", icon: "funnel" },
    { href: "/stats/oyun", label: "Proje oyunu", icon: "game" },
    { href: "/stats/mesajlar", label: "Mesajlar", icon: "inbox" },
    { href: "/stats/linkler", label: "Kişiye özel linkler", icon: "link" },
  ] },
];

/** Keeps ?r and ?g when moving between pages. */
function useKeep() {
  const sp = useSearchParams();
  const keep = new URLSearchParams();
  for (const k of ["r", "g"]) {
    const v = sp.get(k);
    if (v) keep.set(k, v);
  }
  return keep.size ? `?${keep}` : "";
}

export function Sidebar({ newMessages, live }: { newMessages: number; live: number }) {
  const path = usePathname();
  const q = useKeep();
  return (
    <aside className="sx-side">
      <Link prefetch={false} href={`/stats${q}`} className="sx-brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo.png" alt="" />
        <div><b>Ataberk Soylu</b><span>Site istatistikleri</span></div>
      </Link>
      <button type="button" className="sx-search" onClick={() => dispatchEvent(new Event("sx-palette"))}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
        <span>Ara veya git</span>
        <kbd>⌘K</kbd>
      </button>
      <nav className="sx-nav" aria-label="Panel bölümleri">
        {NAV.map((g) => (
          <div key={g.group} style={{ display: "contents" }}>
            {g.group && <span className="grp">{g.group}</span>}
            {g.items.map((n) => {
              const on = n.href === "/stats" ? path === "/stats" : path.startsWith(n.href) || (n.href === "/stats/ziyaretciler" && path.startsWith("/stats/v/"));
              return (
                <Link prefetch={false} key={n.href} href={n.href + q} aria-current={on ? "page" : undefined}>
                  <Ico name={n.icon} />
                  {n.label}
                  {n.icon === "inbox" && newMessages > 0 && <span className="badge">{newMessages}</span>}
                  {n.icon === "live" && live > 0 && <span className="live">{live}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="sx-side-foot">
        <div className="row">
          <span>Görünüm</span>
          <ThemeToggle />
        </div>
        <span>Saatler İstanbul saatidir. Botlar ve bu tarayıcı sayılmaz.</span>
        <form action={signOut}><button className="linkbtn">Çıkış yap</button></form>
      </div>
    </aside>
  );
}

const THEME_KEY = "ab_stats_theme";
const themeNow = () => document.documentElement.dataset.theme ?? "dark";
const onTheme = (cb: () => void) => {
  addEventListener("sx-theme", cb);
  return () => removeEventListener("sx-theme", cb);
};
export function ThemeToggle() {
  const theme = useSyncExternalStore(onTheme, themeNow, () => null);
  return (
    <span className="theme" role="group" aria-label="Görünüm">
      {[["dark", "Koyu"], ["light", "Açık"]].map(([k, t]) => (
        <button key={k} type="button" aria-pressed={theme === k} onClick={() => applyTheme(k)}>{t}</button>
      ))}
    </span>
  );
}
export function applyTheme(k: string) {
  document.documentElement.dataset.theme = k;
  try { localStorage.setItem(THEME_KEY, k); } catch {}
  dispatchEvent(new Event("sx-theme"));
}
// Runs in <head> before paint: the saved theme, and whether this session saw the intro.
export const HEAD_SCRIPT = `try{var t=localStorage.getItem("${THEME_KEY}");if(t)document.documentElement.dataset.theme=t;if(sessionStorage.getItem("ab_stats_intro"))document.documentElement.dataset.sxSeen="1"}catch(e){}`;

/** Page title, explanation and the period / grouping controls. */
export function PageHead({ title, children, grouping = false, range = true, back, aside }: {
  title: string; children?: ReactNode; grouping?: boolean; range?: boolean; back?: { href: string; label: string }; aside?: ReactNode;
}) {
  const path = usePathname();
  const sp = useSearchParams();
  const link = (k: string, v: string) => {
    const p = new URLSearchParams(sp.toString());
    p.delete("gun");
    p.set(k, v);
    if (k === "r") p.delete("g");
    return `${path}?${p}`;
  };
  const legacy = { "1": "bugun", "7": "7", "30": "30", "90": "90" }[sp.get("gun") ?? ""];
  const r = sp.get("r") ?? legacy ?? "30";
  const g = sp.get("g") ?? (r === "365" ? "ay" : r === "90" ? "hafta" : "gun");
  return (
    <header className="sx-head">
      <div>
        {back && <Link prefetch={false} href={back.href} className="back">← {back.label}</Link>}
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
      <div className="sx-filters">
        {aside}
        {grouping && r !== "bugun" && (
          <Segmented label="Gruplama" options={GROUPS.map((x) => ({ key: x.key, label: x.label, href: link("g", x.key), on: x.key === g }))} />
        )}
        {range && <Segmented label="Dönem" options={RANGES.map((x) => ({ key: x.key, label: x.label, href: link("r", x.key), on: x.key === r }))} />}
      </div>
    </header>
  );
}

/** Apple-style segmented control: a thumb slides to the chosen option. */
export function Segmented({ options, label }: { options: { key: string; label: string; href: string; on: boolean }[]; label?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState<{ x: number; w: number } | null>(null);
  const active = options.findIndex((o) => o.on);
  useLayoutEffect(() => {
    const measure = () => {
      const el = track.current?.querySelectorAll<HTMLElement>("a")[active];
      if (el) setThumb({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    return () => ro.disconnect();
  }, [active]);
  return (
    <div className="seg" role="group" aria-label={label} ref={track}>
      {thumb && <span className="seg-thumb" style={{ transform: `translateX(${thumb.x}px)`, width: thumb.w }} aria-hidden="true" />}
      {options.map((o) => (
        <Link prefetch={false} key={o.key} href={o.href} aria-current={o.on ? "true" : undefined} scroll={false}>{o.label}</Link>
      ))}
    </div>
  );
}

const ease = (t: number) => 1 - Math.pow(2, -10 * t);
/** A formatted figure ("1.064", "%7,9", "34 sn") that counts up from zero on first paint. */
export function CountUp({ text, delay = 0 }: { text: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const groups = text.match(/\d[\d.]*(,\d+)?/g);
    if (!el || !groups || groups.length !== 1 || reduced()) return;
    const raw = groups[0];
    const decimals = raw.includes(",") ? raw.split(",")[1].length : 0;
    const target = Number(raw.replace(/\./g, "").replace(",", "."));
    const fmt = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    const [before, after] = text.split(raw);
    let frame = 0;
    const intro = !document.documentElement.dataset.sxSeen ? 850 : 0;
    const start = performance.now() + delay + intro;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1300));
      el.textContent = before + fmt.format(target * ease(t)) + after;
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    el.textContent = before + fmt.format(0) + after;
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [text, delay]);
  return <span ref={ref}>{text}</span>;
}

/** Marks the intro as seen for this browser session, and stops counting this browser. */
export function SessionMarks() {
  useEffect(() => {
    try {
      sessionStorage.setItem("ab_stats_intro", "1");
      localStorage.setItem("ab_notrack", "1");
    } catch {}
    const t = setTimeout(() => { document.documentElement.dataset.sxSeen = "1"; }, 1900);
    return () => clearTimeout(t);
  }, []);
  return null;
}

/** Re-renders the page from the server every few seconds while the tab is visible. */
export function AutoRefresh({ every = 10 }: { every?: number }) {
  const router = useRouter();
  const [left, setLeft] = useState(every);
  useEffect(() => {
    const id = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setLeft((s) => {
        if (s <= 1) {
          router.refresh();
          return every;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [every, router]);
  return <span className="live-note"><span className="live-dot" />Canlı · {left} sn sonra yenilenir</span>;
}

export function Ambient() {
  return <div className="sx-ambient" aria-hidden="true"><i className="a1" /><i className="a2" /><i className="a3" /></div>;
}

export function SignIn() {
  const [state, action, pending] = useActionState(signIn, { error: null as string | null });
  return (
    <div className="sx sx-login">
      <Ambient />
      <form action={action} className="card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo.png" alt="" />
        <h1>Site istatistikleri</h1>
        <p>Devam etmek için panel şifresini girin.</p>
        <input name="password" type="password" autoComplete="current-password" aria-label="Şifre" placeholder="Şifre" autoFocus required />
        <button className="btn primary" disabled={pending}>Giriş yap</button>
        <span className="err" aria-live="polite">{state.error}</span>
      </form>
    </div>
  );
}

export function CopyLink({ slug }: { slug: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="btn sm"
      onClick={() => {
        navigator.clipboard.writeText(linkFor(slug));
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
    >
      {done ? "Kopyalandı" : "Linki kopyala"}
    </button>
  );
}

export function NewLink() {
  const [state, action, pending] = useActionState(createLink, { error: null as string | null, slug: undefined as string | undefined });
  return (
    <form action={action} className="form-row">
      <input className="input" name="label" placeholder="Kime? (ör. Birkan) · link: ataberksoylu.com/birkan" required />
      <input className="input" name="note" placeholder="Not (ör. teklif maili, LinkedIn DM)" />
      <button className="btn primary" disabled={pending}>Link oluştur</button>
      {state.error && <p className="err" style={{ gridColumn: "1 / -1", margin: 0 }}>{state.error}</p>}
      {state.slug && (
        <div className="ok-box">
          <code>{linkFor(state.slug)}</code>
          <CopyLink slug={state.slug} />
        </div>
      )}
    </form>
  );
}
