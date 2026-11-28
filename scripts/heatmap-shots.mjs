// Screenshots behind the click and scroll maps on /stats (app/stats/haritalar).
// Each page is shot window by window while scrolling down, so pinned and WebGL
// sections appear the way a visitor saw them at that scroll position; the frames
// are stacked at their scroll offsets in the dashboard.
//
//   npm run shots:stats                       # default pages, live site
//   npm run shots:stats -- http://localhost:3000 /tr /tr/lab
//
// Writes public/stats-shots/<page>/<d|m>-<n>.jpg and app/stats/shots.json. The manifest
// also lists where every link and tracked button sits on the page ("anchors"), so
// clicks recorded before click positions were (only which link was clicked) can be
// placed on the map at their element.
// Re-run after a layout change so clicks land on the right picture.
import { chromium } from "playwright";
import { mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";

const args = process.argv.slice(2);
const base = args[0]?.startsWith("http") ? args.shift() : "https://www.ataberksoylu.com";
const paths = args.length ? args : ["/tr", "/en", "/tr/lab", "/tr/iletisim", "/en/contact", "/tr/about"];
const LAYOUTS = { d: { width: 1440, height: 900, isMobile: false }, m: { width: 390, height: 844, isMobile: true } };
const MAX_FRAMES = 40;
const manifestPath = "app/stats/shots.json";
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : {};
const slug = (p) => p.replace(/^\/|\/$/g, "").replace(/[^a-z0-9]+/gi, "-") || "root";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
for (const path of paths) {
  const dir = `public/stats-shots/${slug(path)}`;
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  manifest[path] = {};
  for (const [key, l] of Object.entries(LAYOUTS)) {
    const ctx = await browser.newContext({
      viewport: { width: l.width, height: l.height }, deviceScaleFactor: 1, isMobile: l.isMobile, hasTouch: l.isMobile,
      reducedMotion: "no-preference",
    });
    // Never counted as a visitor; cookie notice and intro already seen.
    await ctx.addInitScript(() => { try { localStorage.setItem("ab_notrack", "1"); } catch {} });
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: "networkidle", timeout: 120000 }).catch(() => {});
    await wait(6000);
    const docH = await page.evaluate(() => document.documentElement.scrollHeight);
    const last = Math.max(0, docH - l.height);
    const frames = [];
    const anchors = new Map();
    for (let y = 0; frames.length < MAX_FRAMES; y += l.height) {
      const top = Math.min(y, last);
      await page.evaluate((t) => window.scrollTo({ top: t, behavior: "instant" }), top);
      await wait(key === "d" ? 1400 : 1100);
      const at = await page.evaluate(() => Math.round(scrollY));
      await page.screenshot({ path: `${dir}/${key}-${frames.length}.jpg`, type: "jpeg", quality: 58 });
      frames.push(at);
      const found = await page.evaluate((top) => [...document.querySelectorAll("a[href], [data-track]")].map((el) => {
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return null;
        let fixed = false;
        for (let n = el; n && !fixed; n = n.parentElement) {
          const cs = getComputedStyle(n);
          if (cs.visibility === "hidden" || cs.display === "none" || Number(cs.opacity) === 0) return null;
          fixed = cs.position === "fixed";
        }
        const a = el.closest("a[href]");
        let href = null;
        if (a) { const u = new URL(a.href, location.href); href = u.host === location.host ? u.pathname + u.search + u.hash : a.href; }
        return {
          href, track: el.getAttribute("data-track"),
          text: (el.textContent || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 60),
          x: +((r.left + r.width / 2) / innerWidth).toFixed(4), y: Math.round(top + r.top + r.height / 2), fixed,
        };
      }).filter(Boolean), at);
      for (const f of found) {
        const k = `${f.href}|${f.track}|${f.text}|${f.fixed}`;
        if (!anchors.has(k)) anchors.set(k, f);
      }
      if (top >= last) break;
    }
    const list = [...anchors.values()].map(({ y, ...a }) => ({ ...a, py: +(y / docH).toFixed(5) }));
    manifest[path][key] = { w: l.width, h: l.height, docH, frames, at: new Date().toISOString().slice(0, 10), anchors: list };
    console.log(path, key, `${frames.length} kare, ${docH}px`);
    await ctx.close();
  }
}
await browser.close();
writeFileSync(manifestPath, JSON.stringify(manifest, null, 1) + "\n");
