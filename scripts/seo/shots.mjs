// Screenshots of key pages at several widths, for before/after comparison.
// Usage: node scripts/seo/shots.mjs <base-url> <out-dir> [path ...]
// Animations are frozen where CSS allows; the home page's WebGL stage keeps
// moving, so home shots are compared by eye and by layout, not pixel by pixel.
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";

const [base = "http://localhost:3000", out = ".scratch/shots", ...rest] = process.argv.slice(2);
const paths = rest.length ? rest : ["/tr", "/en", "/tr/about", "/tr/hizmetler", "/tr/hizmetler/web-tasarim", "/tr/medya", "/tr/iletisim", "/tr/work/ala-cekmekoy"];
const widths = (process.env.WIDTHS ?? "375,768,1440").split(",").map(Number);
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const report = [];
for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: width < 700 ? 812 : width < 1100 ? 1024 : 900 }, deviceScaleFactor: 1, reducedMotion: process.env.MOTION ? "no-preference" : "reduce" });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  for (const path of paths) {
    errors.length = 0;
    await page.goto(base + path, { waitUntil: "networkidle", timeout: 60000 }).catch((e) => errors.push(String(e)));
    await page.waitForTimeout(1500);
    const name = `${path.replace(/^\//, "").replace(/\//g, "_") || "root"}-${width}`;
    await page.screenshot({ path: `${out}/${name}.png`, fullPage: false });
    // Layout fingerprint: the page's height, horizontal overflow, and its headings.
    const layout = await page.evaluate(() => ({
      height: document.documentElement.scrollHeight,
      overflowX: document.documentElement.scrollWidth > innerWidth + 1,
      h1: [...document.querySelectorAll("h1")].map((h) => h.textContent.trim().slice(0, 80)),
      sections: document.querySelectorAll("main section, main > header").length,
    }));
    report.push({ path, width, ...layout, errors: [...errors] });
  }
  await context.close();
}
await browser.close();
writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 2));
for (const r of report) console.log(`${r.width}\t${r.path}\th=${r.height}\toverflowX=${r.overflowX}\tsections=${r.sections}\terrors=${r.errors.length}`);
