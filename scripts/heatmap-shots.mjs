// Screenshots behind the click and scroll maps on /stats (app/stats/haritalar).
// Each page is shot window by window while scrolling down, so pinned and WebGL
// sections appear the way a visitor saw them at that scroll position; the frames
// are stacked at their scroll offsets in the dashboard.
//
//   npm run shots:stats                       # default pages, live site
//   npm run shots:stats -- http://localhost:3000 /tr /tr/lab
//
// Writes public/stats-shots/<page>/<d|m>-<n>.jpg and app/stats/shots.json.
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
    for (let y = 0; frames.length < MAX_FRAMES; y += l.height) {
      const top = Math.min(y, last);
      await page.evaluate((t) => window.scrollTo({ top: t, behavior: "instant" }), top);
      await wait(key === "d" ? 1400 : 1100);
      const at = await page.evaluate(() => Math.round(scrollY));
      await page.screenshot({ path: `${dir}/${key}-${frames.length}.jpg`, type: "jpeg", quality: 58 });
      frames.push(at);
      if (top >= last) break;
    }
    manifest[path][key] = { w: l.width, h: l.height, docH, frames, at: new Date().toISOString().slice(0, 10) };
    console.log(path, key, `${frames.length} kare, ${docH}px`);
    await ctx.close();
  }
}
await browser.close();
writeFileSync(manifestPath, JSON.stringify(manifest, null, 1) + "\n");
