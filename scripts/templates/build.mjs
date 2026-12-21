// npm run templates: builds the website templates.
// templates/<key>.html is the source: {{Türkçe||English}} pairs become two
// files, public/templates/<key>/tr.html and en.html. <!--fonts: a b--> becomes
// the local faces plus the Google Fonts address the downloaded copy uses
// (lib/hub/template-file.ts swaps them). With --shots it also takes the posters.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { FONTS } from "./fonts.data.mjs";

const keys = readdirSync("templates").filter((f) => f.endsWith(".html")).map((f) => f.slice(0, -5));
const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const todo = only.length ? keys.filter((k) => only.includes(k)) : keys;

const KIT = `<script>
  // Keeps text on the accent colour readable and tells canvases to re-read it.
  function readAccent() {
    const root = document.documentElement;
    const hex = getComputedStyle(root).getPropertyValue("--accent").trim().replace("#", "");
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    root.style.setProperty("--on-accent", 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.19 ? "#0c0c0c" : "#ffffff");
    dispatchEvent(new Event("accent"));
  }
  readAccent();
</script>`;

for (const key of todo) {
  const src = readFileSync(`templates/${key}.html`, "utf8");
  mkdirSync(`public/templates/${key}`, { recursive: true });
  for (const [i, lang] of ["tr", "en"].entries()) {
    const html = src
      .replace(/\{\{([\s\S]*?)\|\|([\s\S]*?)\}\}/g, (_, ...m) => m[i])
      .replace("<html>", `<html lang="${lang}">`)
      .replace(/<!--fonts: ([^>]+?)-->/, (_, ids) => {
        const list = ids.trim().split(/\s+/);
        const families = list.map((id) => FONTS[id].url.match(/family=[^&]+/)[0]).join("&amp;");
        return `<style data-fonts="https://fonts.googleapis.com/css2?${families}&amp;display=swap">\n${list.map((id) => readFileSync(`scripts/templates/faces/${id}.css`, "utf8")).join("")}</style>`;
      })
      .replace("<!--kit-->", KIT)
      // Keep campaign photography inside the downloadable HTML file.
      .replace(/src="art\/([a-z0-9-]+\.webp)"/g, (_, file) => {
        const bytes = readFileSync(`templates/art/${file}`);
        return `src="data:image/webp;base64,${bytes.toString("base64")}"`;
      });
    if (/\{\{|\}\}|<!--(fonts|kit)/.test(html)) throw new Error(`${key}/${lang}: unresolved marker`);
    const withScenes = html.replace(/<!--scene: ([a-z-]+)-->/g, (_, file) =>
      readFileSync(`templates/scenes/${file}.js`, "utf8"));
    // Blender exports indexed meshes. Inline only the assets used by this page.
    const b64 = (file) => readFileSync(`templates/models/${file}`).toString("base64");
    const standalone = withScenes
      .replace(/@model\(([A-Za-z]+)\)/g, (_, name) => `{mesh:"${b64(name + ".bin")}",meta:${readFileSync(`templates/models/${name}.json`, "utf8")},` +
        `ao:"data:image/webp;base64,${b64(name + "-ao.webp")}",env:"data:image/webp;base64,${b64(name + "-env.webp")}"` +
        (existsSync(`templates/models/${name}-nrm.webp`) ? `,nrm:"data:image/webp;base64,${b64(name + "-nrm.webp")}"` : "") + "}")
      .replace(/@mesh\(([A-Za-z]+)\)/g, (_, name) => b64(name + ".bin"))
      .replace(/@anchors\(([A-Za-z]+)\)/g, (_, name) => JSON.stringify(JSON.parse(readFileSync(`templates/models/${name}.json`, "utf8")).anchors || {}));
    writeFileSync(`public/templates/${key}/${lang}.html`, standalone);
  }
}
console.log(`built ${todo.length} templates`);

if (process.argv.includes("--shots")) {
  const { chromium } = await import("playwright");
  const { createServer } = await import("node:http");
  const server = createServer((q, s) => {
    try {
      const path = new URL(q.url, "http://x").pathname;
      s.setHeader("Content-Type", path.endsWith(".html") ? "text/html" : "font/woff2");
      s.end(readFileSync(`public${path}`));
    } catch { s.statusCode = 404; s.end(); }
  }).listen(0);
  const base = `http://localhost:${server.address().port}`;
  const browser = await chromium.launch({ args: ["--use-angle=metal", "--enable-gpu"] });
  const queue = todo.flatMap((k) => ["tr", "en"].map((l) => [k, l]));
  await Promise.all([1, 2, 3, 4].map(async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      const [key, lang] = job;
      const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
      page.on("pageerror", (e) => console.log(key, lang, String(e)));
      await page.goto(`${base}/templates/${key}/${lang}.html`);
      await page.waitForTimeout(2600);
      await page.screenshot({ path: `public/templates/${key}/${lang}.jpg`, type: "jpeg", quality: 82 });
      if (process.argv.includes("--review") && lang === "tr") {
        const h = await page.evaluate(() => document.documentElement.scrollHeight);
        for (let i = 1, y = 760; y < h - 100 && i < 6; i++, y += 760) {
          await page.evaluate((to) => scrollTo({ top: to, behavior: "instant" }), y); await page.waitForTimeout(900);
          await page.screenshot({ path: `.scratch/tpl/${key}-${i}.jpg`, type: "jpeg", quality: 70 });
        }
        await page.setViewportSize({ width: 390, height: 800 }); await page.reload(); await page.waitForTimeout(1800);
        await page.screenshot({ path: `.scratch/tpl/${key}-m.jpg`, type: "jpeg", quality: 70, fullPage: true });
        console.log(key, "phone overflow:", await page.evaluate(() => document.documentElement.scrollWidth > innerWidth));
      }
      await page.close();
    }
  }));
  await browser.close();
  server.close();
}
