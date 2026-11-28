// Renders the globe's land mask (equirectangular, 1024×512, white land on
// black, lat 90 → -90 top to bottom) from the stats world map paths, which
// are equirectangular from lat0 = 84 at 1000 px per 360°.
// Run: node scripts/earth-mask.mjs → public/models/earth-mask.png
import { readFileSync } from "node:fs";
import { chromium } from "playwright";

const world = JSON.parse(readFileSync(new URL("../content/stats/world-paths.json", import.meta.url)));
const W = 1024, H = 512;
const k = W / world.w; // px per map unit (same on both axes: 360° ↔ w)
const dy = ((90 - world.lat0) * W) / 360;
const paths = world.countries.map((c) => `<path d="${c.path}"/>`).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="#000"/>
<g transform="translate(0 ${dy}) scale(${k})" fill="#fff" stroke="#fff" stroke-width="0.6">${paths}</g>
<rect y="${H - (22 * H) / 180}" width="${W}" height="${(22 * H) / 180}" fill="#fff"/>
</svg>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.setContent(`<html><body style="margin:0">${svg}</body></html>`);
await page.screenshot({ path: new URL("../public/models/earth-mask.png", import.meta.url).pathname, clip: { x: 0, y: 0, width: W, height: H } });
await browser.close();
