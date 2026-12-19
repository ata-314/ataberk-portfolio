// npm run seo:performance: Lighthouse (mobile) on one page of each kind.
// BASE picks the address (default http://localhost:3000). Lab numbers from one
// machine: compare runs from the same machine only, never as field data.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";

const BASE = (process.env.BASE ?? "http://localhost:3000").replace(/\/$/, "");
const OUT = process.env.OUT ?? ".scratch/lighthouse";
const paths = process.argv.slice(2).length ? process.argv.slice(2) : [
  "/tr", "/tr/hizmetler/web-tasarim", "/tr/medya", "/tr/araclar", "/tr/araclar/ai-video-prompt-olusturucu", "/tr/promptlar", "/tr/yapay-zeka-araclari", "/tr/filmler",
];
mkdirSync(OUT, { recursive: true });
const rows = [];
for (const path of paths) {
  const file = `${OUT}/${path.slice(1).replaceAll("/", "_")}.json`;
  try {
    execFileSync("npx", ["--yes", "lighthouse", BASE + path, "--quiet", "--output=json", `--output-path=${file}`, "--chrome-flags=--headless=new"], { stdio: "ignore", timeout: 180_000 });
    const r = JSON.parse(readFileSync(file, "utf8"));
    const s = (k) => Math.round((r.categories[k]?.score ?? 0) * 100);
    const v = (k) => r.audits[k]?.displayValue ?? "?";
    rows.push({ path, performance: s("performance"), accessibility: s("accessibility"), practices: s("best-practices"), seo: s("seo"), LCP: v("largest-contentful-paint"), CLS: v("cumulative-layout-shift"), TBT: v("total-blocking-time") });
  } catch (e) {
    rows.push({ path, performance: `failed: ${e.message.slice(0, 60)}` });
  }
}
console.table(rows);
