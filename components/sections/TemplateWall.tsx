"use client";

import Link from "next/link";
import { useRef, type FocusEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Locale } from "@/lib/i18n";
import "./template-wall.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// The free templates as a curved wall of running sites. The section opens
// inside one of them, edge to edge; scrolling pulls the camera back until all
// nine stand round the visitor. The first tile is the large one in the middle.
// Clips and their first frames: public/template-wall/<key>-<locale>.{mp4,webp}.
export type WallTile = { key: string; name: string; href: string };

const clamp = gsap.utils.clamp(0, 1);
const smooth = (x: number, a: number, b: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };

export function TemplateWall({ locale, tiles, total, hub }: { locale: Locale; tiles: WallTile[]; total: number; hub: string }) {
  const root = useRef<HTMLElement>(null);
  const tr = locale === "tr";

  useGSAP(() => {
    const section = root.current;
    if (!section) return;
    const mm = gsap.matchMedia();
    const pick = <T extends HTMLElement>(q: string) => section.querySelector<T>(q)!;

    // Clips load one screen ahead and run only while they can be seen.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const videos = [...section.querySelectorAll("video")];
      const io = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
        const video = target as HTMLVideoElement;
        if (!isIntersecting) return video.pause();
        if (!video.src) video.src = video.dataset.src!;
        video.play().catch(() => {});
      }), { rootMargin: "40% 0px" });
      videos.forEach((v) => io.observe(v));
      return () => { io.disconnect(); videos.forEach((v) => v.pause()); };
    });

    // Same query as the pinned layout in template-wall.css.
    mm.add("(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)", () => {
      const stage = pick(".tw-stage"), wall = pick(".tw-wall"), big = pick(".tw-tile"), head = pick(".tw-head");
      let zoom = 1, lift = 0;
      const measure = () => {
        // Layout sizes only: transforms do not affect offset*.
        const w = big.offsetWidth, h = big.offsetHeight;
        zoom = Math.max(stage.clientWidth / w, stage.clientHeight / h) * 1.01;
        lift = stage.clientHeight / 2 - (wall.offsetTop + big.offsetTop + h / 2);
      };
      const pull = (p: number) => {
        const k = smooth(p, 0.06, 0.86);
        // Equal scroll gives equal change of size, so the pull-back feels even.
        gsap.set(wall, { scale: Math.pow(zoom, 1 - k), y: lift * (1 - k) });
        section.style.setProperty("--fold", `${72 - 48 * smooth(p, 0.2, 0.95)}deg`);
        section.style.setProperty("--others", String(smooth(p, 0.08, 0.3)));
        const text = smooth(p, 0.62, 0.88);
        gsap.set(head, { autoAlpha: text, y: 36 * (1 - text) });
        section.dataset.open = String(p > 0.8);
      };
      const run = ScrollTrigger.create({
        trigger: section, start: "top top", end: "bottom bottom", scrub: true,
        onRefreshInit: measure, onRefresh: (s) => { measure(); pull(s.progress); }, onUpdate: (s) => pull(s.progress),
      });
      measure();
      pull(run.progress);
      gsap.fromTo(stage, { clipPath: "inset(9% 9% 9% 9% round 28px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
        scrollTrigger: {
          trigger: section, start: "top 85%", end: "top top", scrub: true,
          // A finished clip still costs a mask on every frame; drop it.
          onToggle: (s) => { section.dataset.full = String(s.progress === 1); },
          onRefresh: (s) => { section.dataset.full = String(s.progress === 1); },
        },
      });

      // The open wall leans a little towards the cursor.
      const rx = gsap.quickTo(".tw-lean", "rotationX", { duration: 0.9, ease: "power3" });
      const ry = gsap.quickTo(".tw-lean", "rotationY", { duration: 0.9, ease: "power3" });
      const lean = (e: PointerEvent) => {
        const on = e.pointerType === "mouse" && section.dataset.open === "true";
        rx(on ? (0.5 - e.clientY / innerHeight) * 5 : 0);
        ry(on ? (e.clientX / innerWidth - 0.5) * 7 : 0);
      };
      const rest = () => { rx(0); ry(0); };
      section.addEventListener("pointermove", lean);
      section.addEventListener("pointerleave", rest);
      return () => {
        section.removeEventListener("pointermove", lean);
        section.removeEventListener("pointerleave", rest);
        section.style.removeProperty("--fold");
        section.style.removeProperty("--others");
        delete section.dataset.open;
        delete section.dataset.full;
      };
    });
    return () => mm.revert();
  }, { scope: root });

  // Keyboard focus inside the pinned wall brings the open wall into view.
  const reveal = (e: FocusEvent<HTMLElement>) => {
    const section = root.current;
    if (!section || !(e.target as HTMLElement).matches(":focus-visible") || section.dataset.open !== "false") return;
    window.scrollTo({ top: section.getBoundingClientRect().bottom + scrollY - innerHeight, behavior: "instant" });
  };

  return (
    <section ref={root} id="templates" aria-labelledby="templates-title" className="tw relative z-20" onFocus={reveal}>
      <div className="tw-stage">
        <div className="tw-head hero-copy">
          <h2 id="templates-title">{tr ? `${total} hazır site. Hepsi ücretsiz.` : `${total} ready-made sites. All free.`}</h2>
          <div>
            <p>{tr ? "Birini seç, markanın adını ve rengini gir, HTML dosyasını indir. Üyelik yok." : "Pick one, enter your brand name and colour, download the HTML file. No sign-up."}</p>
            <Link href={hub} data-track="home_templates" className="tw-all">{tr ? "Şablonları dene" : "Try the templates"} <span aria-hidden>→</span></Link>
          </div>
        </div>
        <div className="tw-lean">
          <ul className="tw-wall">
            {tiles.map((t) => (
              <li key={t.key} className="tw-tile">
                <Link href={t.href} data-track="home_templates" prefetch={false}>
                  <video data-src={`/template-wall/${t.key}-${locale}.mp4`} poster={`/template-wall/${t.key}-${locale}.webp`} muted loop playsInline preload="none" aria-hidden tabIndex={-1} />
                  <span>{t.name.split(" · ")[0]}<i>{t.name.includes(" · ") && ` · ${t.name.split(" · ")[1]}`}</i></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
