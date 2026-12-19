"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import type { SiteContent } from "@/content/site";
import { guidePath } from "@/content/guides";
import { translatePath } from "@/content/services";
import { contactPage, contactPath } from "@/content/contact";
import { SECTIONS, sectionOf, sectionPath, comparePath } from "@/lib/hub/sections";
import { scrollState } from "../three/scroll-state";

// The search palette loads on first use (Cmd/Ctrl+K or the search button).
const SearchPalette = dynamic(() => import("../search/SearchPalette"), { ssr: false });

// The other language's address of a platform page before the page's own
// hreflang link is read: the same section's front page, which always exists.
function sectionFallback(pathname: string, from: Locale, to: Locale) {
  const [, , base, slug] = pathname.split("/");
  const section = base ? sectionOf(from, base) : undefined;
  if (!section) return undefined;
  return slug ? sectionPath(section, to) : pathname.replace(`/${from}/${SECTIONS[section][from]}`, `/${to}/${SECTIONS[section][to]}`);
}

// Apple-style liquid glass capsule floating at the top of every page, above
// all content layers. Always visible; the open menu is a glass sheet
// (motion in globals.css under nav-).
export function Nav({ locale, t, resourceKinds = [] }: { locale: Locale; t: SiteContent["nav"]; resourceKinds?: { id: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const other = locale === "tr" ? "en" : "tr";
  // Each page names its own translation (hreflang); that address is exact
  // where a slug differs between the languages.
  const [exact, setExact] = useState<{ at: string; href: string } | null>(null);
  useEffect(() => {
    const read = () => {
      const link = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${other}"]`);
      const href = link ? new URL(link.href).pathname : null;
      setExact(href ? { at: pathname, href } : null);
    };
    const timer = window.setTimeout(read, 60);
    return () => window.clearTimeout(timer);
  }, [pathname, other]);
  const otherPath = exact?.at === pathname ? exact.href : sectionFallback(pathname, locale, other) ?? translatePath(pathname, locale, other);
  const tr = locale === "tr";
  const panel = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Work, services and about are sections of the home page; tools, resources
  // and media are places of their own.
  const links = [
    { href: `/${locale}#work`, id: "work", label: t.work },
    { href: `/${locale}#services`, id: "services", label: tr ? "Hizmetler" : "Services" },
    { href: sectionPath("tools", locale), id: "tools", label: tr ? "Araçlar" : "Tools" },
    { href: sectionPath("resources", locale), id: "resources", label: tr ? "Kaynaklar" : "Resources" },
    { href: guidePath(locale), id: "media", label: tr ? "Medya" : "Media" },
    { href: `/${locale}#about`, id: "about", label: tr ? "Hakkımda" : "About" },
  ];
  // What opens under Resources.
  const resources = [
    { href: sectionPath("templates", locale), label: tr ? "Site Şablonları" : "Website Templates", note: tr ? "Canlı dene, HTML olarak indir" : "Try them live, download the HTML" },
    { href: sectionPath("prompts", locale), label: tr ? "Prompt Library" : "Prompt Library", note: tr ? "Kopyalanmaya hazır promptlar" : "Prompts ready to copy" },
    { href: sectionPath("aiTools", locale), label: tr ? "Yapay Zekâ Araçları" : "AI Tools", note: tr ? "Resmî kaynaklardan doğrulanmış rehber" : "A directory checked against official sources" },
    { href: comparePath(locale), label: tr ? "Karşılaştırmalar" : "Comparisons", note: tr ? "Hangi araç hangi iş için" : "Which tool for which job" },
    ...resourceKinds.map((k) => ({ href: `${sectionPath("resources", locale)}#c=${k.id}`, label: k.label, note: "" })),
    { href: sectionPath("films", locale), label: tr ? "Filmler" : "Films", note: tr ? "Yapay zekâ tanıtım filmleri" : "AI brand films" },
    { href: guidePath(locale), label: tr ? "Rehberler" : "Guides", note: tr ? "Yazılar ve videolar" : "Articles and videos" },
    { href: sectionPath("resources", locale), label: tr ? "Tüm kaynaklar" : "All resources", note: "" },
  ];
  const [menu, setMenu] = useState(false);
  const menuTimer = useRef(0);
  // Escape hands focus back to the link without opening the menu again.
  const quiet = useRef(false);
  const openMenu = () => { window.clearTimeout(menuTimer.current); setMenu(true); };
  const closeMenu = (delay = 160) => { window.clearTimeout(menuTimer.current); menuTimer.current = window.setTimeout(() => setMenu(false), delay); };
  const [search, setSearch] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch((v) => !v);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  // Following a link closes what was open.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenu(false);
  }, [pathname]);
  // The contact page, the one action, set apart from the section links.
  const cta = { href: contactPath(locale), label: contactPage[locale].cta };
  // The sheet stays mounted for its closing animation.
  const [closing, setClosing] = useState(false);
  const close = () => {
    if (!open || closing) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setOpen(false); return; }
    setClosing(true);
    window.setTimeout(() => { setOpen(false); setClosing(false); }, 300);
  };

  // While the sheet is open (and not folding away) the WebGL stage draws at
  // half rate, so the glass re-frosts less often (see RawStage).
  useEffect(() => {
    const html = document.documentElement;
    if (open && !closing) html.dataset.menuOpen = "true";
    else delete html.dataset.menuOpen;
    return () => { delete html.dataset.menuOpen; };
  }, [open, closing]);

  // Sheet links to a section on this page wait for the sheet to fold away
  // (the page is scroll-locked while it is open), then glide there.
  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = pathname === `/${locale}` ? document.getElementById(id) : null;
    if (!target) { close(); return; }
    event.preventDefault();
    close();
    window.setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    }, 360);
  };

  // Desktop: a glass pill slides under the hovered link, and rests under the
  // section currently on screen.
  const navRef = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const [onScreen, setOnScreen] = useState<string | null>(null);
  const home = pathname === `/${locale}`;
  const base = pathname.split("/")[2] ?? "";
  const section = sectionOf(locale, base);
  const current = home
    ? onScreen
    : pathname === guidePath(locale) || /^\/(tr\/rehber|en\/guides)\//.test(pathname) ? "media"
    : section === "tools" ? "tools"
    : section && section !== "links" ? "resources"
    : base === "about" ? "about"
    : base === "work" ? "work"
    : /^(hizmetler|services)$/.test(base) ? "services"
    : null;
  const [hovered, setHovered] = useState<string | null>(null);
  // Site chrome waits for the home stage's opening (data-stage-intro); pages
  // without a stage have no opening, so the nav marks it done itself or the
  // header stayed invisible there.
  useEffect(() => {
    if (!home && !document.documentElement.dataset.stageIntro) document.documentElement.dataset.stageIntro = "done";
  }, [home]);
  useEffect(() => {
    if (!home) return;
    const ids = ["services", "about", "work", "contact"];
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0));
      const best = ids.reduce<[string | null, number]>((acc, id) => (visible.get(id) ?? 0) > acc[1] ? [id, visible.get(id) ?? 0] : acc, [null, 0]);
      setOnScreen(best[0]);
    }, { rootMargin: "-35% 0px -35% 0px", threshold: [0, 0.01, 0.1, 0.3] });
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [home]);
  useEffect(() => {
    const nav = navRef.current;
    const p = pill.current;
    if (!nav || !p) return;
    const target = hovered ?? current;
    const link = target ? nav.querySelector<HTMLElement>(`[data-nav-id="${target}"]`) : null;
    if (!link) { p.style.opacity = "0"; return; }
    p.style.opacity = "1";
    p.style.width = `${link.offsetWidth}px`;
    p.style.transform = `translateX(${link.offsetLeft}px)`;
  }, [hovered, current]);

  // Page progress feeds the WebGL stage. Event-driven so non-home routes
  // never need the GSAP/Lenis runtime just to report scroll position.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      scrollState.page.current = value;
    };
    const requestUpdate = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [pathname]);

  // Menu: Escape closes, focus is trapped inside while open
  useEffect(() => {
    if (!open) return;
    const el = panel.current;
    const trigger = menuButton.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && el) {
        const items = el.querySelectorAll<HTMLElement>("a, button");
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
    document.addEventListener("keydown", onKey);
    el?.querySelector<HTMLElement>("a, button")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <header data-menu-open={open || undefined} className="pointer-events-none fixed inset-x-0 top-0 z-[100] flex justify-center px-3 pt-3 md:pt-5">
      <div className="nav-capsule liquid-glass pointer-events-auto relative flex w-full max-w-[40rem] items-center justify-between rounded-full py-1.5 pr-1.5 pl-5 md:w-auto md:max-w-none md:gap-6">
        <Link
          href={`/${locale}`}
          className="font-display text-[16px] font-semibold tracking-[-0.02em] text-bone transition-opacity hover:opacity-70"
        >
          Ataberk
        </Link>
        <nav ref={navRef} aria-label="Main" className="nav-links relative hidden items-center text-[13px] md:flex" onMouseLeave={() => setHovered(null)}>
          <span ref={pill} className="nav-pill" aria-hidden="true" />
          {links.map((l, i) => (
            <Link
              key={l.id}
              href={l.href}
              data-nav-id={l.id}
              aria-current={current === l.id ? "true" : undefined}
              {...(l.id === "resources" ? { "aria-haspopup": "true" as const, "aria-expanded": menu, "aria-controls": "nav-resources" } : {})}
              onMouseEnter={() => { setHovered(l.id); if (l.id === "resources") openMenu(); else closeMenu(); }}
              onMouseLeave={l.id === "resources" ? () => closeMenu() : undefined}
              onFocus={() => { setHovered(l.id); if (l.id === "resources") { if (!quiet.current) openMenu(); quiet.current = false; } else closeMenu(0); }}
              onBlur={() => setHovered(null)}
              onKeyDown={l.id === "resources" ? (e) => {
                if (e.key === "ArrowDown") { e.preventDefault(); openMenu(); document.querySelector<HTMLElement>("#nav-resources a")?.focus(); }
                if (e.key === "Escape") closeMenu(0);
              } : undefined}
              className="nav-link relative z-[1] rounded-full px-3 py-2 text-bone/75 lg:px-3.5"
              style={{ animationDelay: `${0.32 + i * 0.05}s` }}
            >
              {l.label}
              {l.id === "resources" && <span aria-hidden className="nav-caret" data-open={menu || undefined} />}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setSearch(true)}
            onMouseEnter={() => closeMenu()}
            className="nav-link nav-search glass-item relative z-[1] ml-1 px-2.5 py-2 text-bone/75"
            style={{ animationDelay: `${0.32 + links.length * 0.05}s` }}
            aria-label={tr ? "Sitede ara (Ctrl veya ⌘ K)" : "Search the site (Ctrl or ⌘ K)"}
            aria-keyshortcuts="Meta+K Control+K"
          >
            <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
              <circle cx="8.5" cy="8.5" r="5.75" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M13 13l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <Link
            href={cta.href}
            data-track="cta_contact"
            className="nav-cta relative z-[1] ml-1 rounded-full px-4 py-2"
            style={{ animationDelay: `${0.32 + links.length * 0.05}s` }}
          >
            {cta.label}
          </Link>
          <Link
            href={otherPath}
            data-track="lang_switch"
            className="nav-link glass-item relative z-[1] ml-1 bg-white/[0.07] px-3 py-2 text-[12px] text-bone/80"
            style={{ animationDelay: `${0.32 + links.length * 0.05}s` }}
            aria-label={other === "en" ? "Switch to English" : "Türkçeye geç"}
          >
            {other.toUpperCase()}
          </Link>
        </nav>
        <div className="flex items-center gap-1.5 md:hidden">
        <button
          type="button"
          onClick={() => setSearch(true)}
          className="glass-item bg-white/[0.08] px-3 py-2.5 text-bone"
          aria-label={tr ? "Sitede ara" : "Search the site"}
        >
          <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.75" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M13 13l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        <Link href={cta.href} data-track="cta_contact" className="nav-cta rounded-full px-4 py-2 text-[13px]">
          {cta.label}
        </Link>
        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen(true)}
          className="glass-item bg-white/[0.08] px-4 py-2 text-[13px] text-bone md:hidden"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {t.menu}
        </button>
        </div>
      </div>

      {menu && (
        <div
          id="nav-resources"
          className="nav-menu liquid-glass liquid-glass-dense pointer-events-auto absolute top-full hidden rounded-[1.5rem] p-2 md:block"
          onMouseEnter={openMenu}
          onMouseLeave={() => closeMenu()}
          onKeyDown={(e) => {
            const items = [...e.currentTarget.querySelectorAll<HTMLElement>("a")];
            const at = items.indexOf(document.activeElement as HTMLElement);
            if (e.key === "ArrowDown") { e.preventDefault(); items[(at + 1) % items.length]?.focus(); }
            if (e.key === "ArrowUp") { e.preventDefault(); items[(at - 1 + items.length) % items.length]?.focus(); }
            if (e.key === "Escape") { quiet.current = true; closeMenu(0); navRef.current?.querySelector<HTMLElement>('[data-nav-id="resources"]')?.focus(); }
          }}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) closeMenu(); }}
        >
          <ul>
            {resources.map((r) => (
              <li key={r.href}>
                <Link href={r.href} onClick={() => setMenu(false)} className="nav-menu-item">
                  <span className="text-bone">{r.label}</span>
                  {r.note && <span className="text-bone-dim">{r.note}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {search && <SearchPalette locale={locale} onClose={() => setSearch(false)} />}

      {open && (
        <div
          ref={panel}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label={t.menu}
          data-closing={closing || undefined}
          className="nav-sheet liquid-glass liquid-glass-dense pointer-events-auto fixed inset-3 z-[100] flex flex-col overflow-y-auto overscroll-contain rounded-[2rem] px-6 pt-5 pb-8"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-[17px] font-semibold tracking-[-0.02em]">Ataberk</span>
            <button type="button" onClick={close} className="glass-item bg-white/[0.08] px-4 py-2 text-[13px] text-bone">
              {t.close}
            </button>
          </div>
          <nav aria-label="Main" className="mt-10 flex flex-col gap-1">
            {links.map((l, i) => (
              <div key={l.id} className="nav-sheet-item" style={{ animationDelay: `${0.08 + 0.05 * i}s` }}>
                <Link
                  href={l.href}
                  onClick={(event) => go(event, l.id)}
                  className="block py-1.5 font-display text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.04em] transition-colors hover:text-bone-dim"
                >
                  {l.label}
                </Link>
                {l.id === "resources" && (
                  <ul className="mt-1 mb-2 flex flex-wrap gap-x-4 gap-y-1.5 text-[15px] text-bone-dim">
                    {resources.slice(0, -1).map((r) => (
                      <li key={r.href}>
                        <Link href={r.href} onClick={close} className="transition-colors hover:text-bone">{r.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>
          <Link
            href={cta.href}
            onClick={close}
            data-track="cta_contact"
            className="nav-sheet-item hero-cta mt-8 w-fit shrink-0 text-lg"
            style={{ animationDelay: `${0.08 + 0.05 * links.length}s` }}
          >
            {cta.label} <span aria-hidden>↗</span>
          </Link>
          <Link
            href={otherPath}
            data-track="lang_switch"
            onClick={close}
            className="nav-sheet-item mt-auto w-fit pt-6 text-sm text-bone-dim"
            style={{ animationDelay: `${0.08 + 0.05 * links.length}s` }}
          >
            {other === "en" ? "English" : "Türkçe"}
          </Link>
        </div>
      )}
    </header>
  );
}
