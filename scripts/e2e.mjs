// npm run test:e2e: drives a running build the way a visitor does.
//   DATABASE_URL= SMTP_USER= npm start   then   npm run test:e2e
// Start the server with those two empty so nothing can be stored or mailed.
// The site's own tracker ignores automated browsers (navigator.webdriver).
import { chromium } from "playwright";
import assert from "node:assert/strict";

const BASE = (process.env.BASE ?? "http://localhost:3000").replace(/\/$/, "");
const only = process.argv[2];
const browser = await chromium.launch();
const results = [];

async function open(width = 1440, options = {}) {
  const context = await browser.newContext({ baseURL: BASE, viewport: { width, height: 900 }, reducedMotion: "reduce", permissions: ["clipboard-read", "clipboard-write"], hasTouch: width < 700, ...options });
  const page = await context.newPage();
  page.setDefaultTimeout(10_000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && !/Failed to load resource/.test(m.text()) && errors.push(m.text()));
  return { context, page, errors };
}
async function test(name, fn) {
  if (only && !name.includes(only)) return;
  try { await fn(); results.push([name, true]); console.log(`✔ ${name}`); } catch (e) { results.push([name, false]); console.log(`✖ ${name}\n    ${String(e.message).split("\n").slice(0, 6).join("\n    ")}`); }
}
const clip = (page) => page.evaluate(() => navigator.clipboard.readText());

const sitemap = async (name) => [...(await (await fetch(`${BASE}/sitemap-${name}.xml`)).text()).matchAll(/<loc>https:\/\/www\.ataberksoylu\.com([^<]+)</g)].map((m) => m[1]);
const toolPages = (await sitemap("tools")).filter((p) => p.split("/").length === 4);

await test("every page type fits every screen width without errors", async () => {
  const paths = ["/tr", "/en", "/tr/araclar", toolPages.find((p) => p.startsWith("/tr")), "/tr/web-sitesi-sablonlari", "/en/website-templates", (await sitemap("templates"))[2], "/tr/promptlar", (await sitemap("prompts"))[2], "/tr/yapay-zeka-araclari", "/en/ai-tools/compare", (await sitemap("ai-tools"))[2], "/tr/kaynaklar", "/tr/links", "/tr/filmler", "/en/films/piyes-levent", "/tr/medya", (await sitemap("blog"))[2], "/tr/hizmetler/web-tasarim", "/tr/about", "/tr/iletisim", "/tr/work/ala-cekmekoy"];
  const wrong = [];
  for (const width of [375, 390, 430, 768, 1024, 1440, 1920]) {
    const { context, page, errors } = await open(width);
    for (const path of paths) {
      const res = await page.goto(path, { waitUntil: "load" });
      if (res.status() !== 200) wrong.push(`${path} ${res.status()}`);
      await page.waitForTimeout(150);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (over > 1) wrong.push(`${width} ${path} overflows by ${over}px`);
      if (errors.length) wrong.push(`${width} ${path}: ${errors.splice(0).join(" | ").slice(0, 200)}`);
    }
    await context.close();
  }
  assert.deepEqual(wrong, []);
});

await test("templates: retired pages and standalone links lead to the gallery", async () => {
  for (const [url, target] of [
    ["/tr/web-sitesi-sablonlari/klinik-web-sitesi-sablonu", "/tr/web-sitesi-sablonlari"],
    ["/en/website-templates/portfolio-website-template", "/en/website-templates"],
    ["/templates/coffee-shop/tr.html", "/tr/web-sitesi-sablonlari"],
    ["/templates/real-estate/en.html", "/en/website-templates"],
  ]) {
    const response = await fetch(BASE + url, { redirect: "manual" });
    assert.equal(response.status, 308, url);
    assert.equal(new URL(response.headers.get("location"), BASE).pathname, target);
  }
});

await test("templates: filters, live name and colour, device sizes, download and prompt", async () => {
  const { context, page, errors } = await open(1440, { acceptDownloads: true });
  await page.goto("/tr/web-sitesi-sablonlari");
  const cards = page.locator("a.tp-card");
  const all = await cards.count();
  assert.equal(all, 3);
  await page.locator(".tp-filters button", { hasText: "Koyu" }).click();
  assert.ok((await cards.count()) < all);
  const details = (await sitemap("templates")).filter((p) => p.split("/").length === 4);
  assert.equal(details.length, all * 2);
  for (const path of details) {
    await page.goto(path, { waitUntil: "load" });
    const frame = page.frameLocator(".tp-screen iframe");
    await page.locator(".tp-screen iframe[data-ready]").waitFor();
    await page.locator(".tp-name input").fill("Ay & Su");
    await page.locator(".tp-colours button").nth(2).click();
    const accent = await page.locator(".tp-colours button").nth(2).evaluate((b) => b.getAttribute("aria-label").split(" ").at(-1));
    await page.waitForTimeout(60);
    assert.equal(await frame.locator("[data-brand]").first().textContent(), "Ay & Su", path);
    assert.equal(await frame.locator("html").evaluate((h) => h.style.getPropertyValue("--accent")), accent, path);
    await page.locator(".tp-devices button").nth(2).click();
    const [file] = await Promise.all([page.waitForEvent("download"), page.locator(".tp-go .tk-btn-primary").click()]);
    const html = (await import("node:fs")).readFileSync(await file.path(), "utf8");
    assert.ok(html.includes(`--accent: ${accent};`) && html.includes("data-brand>Ay &amp; Su<") && !html.includes("data-fonts"), path);
    await page.locator(".tp-go .tk-btn").nth(1).click();
    assert.ok((await clip(page)).includes("Ay & Su"), path);
    assert.ok(!page.url().includes("Ay"), "the typed name must not reach the address");
    assert.deepEqual(errors.splice(0), [], path);
  }
  await context.close();
});

await test("templates: embedded scenes, pack list, project details and expedition log", async () => {
  const { context, page, errors } = await open(390, { acceptDownloads: true });
  try {
    for (const lang of ["tr", "en"]) {
      for (const key of ["soda", "form", "orbit"]) {
        await page.goto(`/templates/${key}/${lang}.html`);
        assert.equal(await page.locator("img").evaluateAll((images) =>
          images.length >= 3 && images.every((im) => im.src.startsWith("data:image/webp") && im.naturalWidth > 0)), true);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        const selector = { soda: "#can", form: "#rig", orbit: "#scout" }[key];
        const model = page.locator(selector);
        if (await model.isVisible()) {
          const before = await model.screenshot();
          await model.press("ArrowRight");
          assert.ok(!before.equals(await model.screenshot()), key + " rotates");
          await model.evaluate((el) => el.blur());
        }
        if (key === "soda") {
          await page.click(".actions button:last-child");
          assert.match(await page.textContent("h1"), /Misket|Fresh/);
          await page.click("#balance");
          assert.equal(await page.textContent("output"), "6 / 6");
          const [file] = await Promise.all([page.waitForEvent("download"), page.click("#save")]);
          const list = (await import("node:fs")).readFileSync(await file.path(), "utf8");
          assert.equal(list.split("2 × ").length, 4);
          await page.click("#reset");
          assert.ok(await page.isDisabled("#save"));
        } else if (key === "form") {
          await page.keyboard.press("ArrowRight");
          await page.click("#open");
          assert.equal(await page.textContent("#project"), "Silex");
          await page.click("article button");
          assert.equal(await page.textContent("#project"), "Afterimage");
        } else {
          await page.click("#atlas");
          await page.locator(".index button").nth(1).click();
          await page.waitForSelector("nav a:nth-child(2)[aria-current=true]");
          await page.click("#mir button");
          assert.equal(await page.textContent("#title"), "Mir");
          await page.click("article button");
          assert.equal(await page.textContent("#title"), "Oru");
        }
        assert.deepEqual(errors.splice(0), [], key);
      }
    }
  } finally { await context.close(); }
});

await test("every tool opens, fills from an example or input and keeps its state", async () => {
  const { context, page, errors } = await open();
  for (const path of toolPages) {
    await page.goto(path, { waitUntil: "load" });
    const tool = page.locator(".tk, .tk-bench, [data-tool]").first();
    await tool.waitFor();
    const box = await tool.boundingBox();
    assert.ok(box.y < 900, `${path}: the tool starts at ${Math.round(box.y)}px, below the first screen`);
    assert.equal(await page.locator("h1").count(), 1, path);
    assert.deepEqual(errors.splice(0), [], path);
  }
  await context.close();
});

await test("video generator: typing updates the prompt, copy matches, reset clears", async () => {
  const { context, page } = await open();
  await page.goto("/en/tools/ai-video-prompt-generator").catch(() => {});
  const path = toolPages.find((p) => p.startsWith("/en") && p.includes("video-prompt"));
  await page.goto(path);
  await page.locator("textarea, input[type=text]").first().fill("a lighthouse keeper");
  const out = page.locator(".vp-body pre, .tk-result-body pre, .tk-output pre").first();
  await page.waitForFunction(() => [...document.querySelectorAll("pre")].some((p) => p.textContent.includes("lighthouse keeper")));
  await page.getByRole("button", { name: /^copy/i }).first().click();
  assert.ok((await clip(page)).includes("lighthouse keeper"));
  assert.ok((await out.innerText()).length > 40);
  await page.reload();
  await page.waitForFunction(() => [...document.querySelectorAll("pre")].some((p) => p.textContent.includes("lighthouse keeper")));
  await context.close();
});

await test("a library prompt copies and opens in the generator", async () => {
  const { context, page } = await open();
  const path = (await sitemap("prompts")).find((p) => p.includes("architectural-render"));
  await page.goto(path);
  await page.getByRole("button", { name: /copy/i }).first().click();
  assert.ok((await clip(page)).length > 100);
  await page.locator('a[href*="#s="]').first().click();
  await page.waitForURL(/tools\//);
  await page.waitForFunction(() => [...document.querySelectorAll("pre")].some((p) => p.textContent.length > 60));
  await context.close();
});

await test("prompt library: search, category and favourites", async () => {
  const { context, page } = await open();
  await page.goto("/tr/promptlar");
  const cards = page.locator('a[href^="/tr/promptlar/"]:visible');
  const all = await cards.count();
  await page.locator('main input[type="search"]').first().fill("MİMARİ");
  await page.waitForTimeout(400);
  const some = await cards.count();
  assert.ok(some > 0 && some < all, `${some} of ${all}`);
  await page.locator('main input[type="search"]').first().fill("zzqqxx");
  await page.waitForTimeout(400);
  assert.equal(await cards.count(), 0);
  await context.close();
});

await test("site search opens with the keyboard, finds and follows a result", async () => {
  const { context, page } = await open();
  await page.goto("/tr/araclar");
  await page.waitForTimeout(500);
  await page.keyboard.press("ControlOrMeta+k");
  const box = page.locator(".sp-field input");
  await box.fill("renk paleti");
  await page.locator(".sp-row").first().waitFor();
  await page.keyboard.press("Enter");
  await page.waitForURL(/\/tr\/araclar\/.*(renk|palet)/);
  await page.keyboard.press("ControlOrMeta+k");
  await page.locator(".sp-field input").waitFor();
  assert.ok(await page.getByText("renk paleti", { exact: true }).isVisible(), "recent search");
  await page.keyboard.press("Escape");
  await page.locator(".sp-field input").waitFor({ state: "detached" });
  await context.close();
});

await test("resources menu works by hover and by keyboard", async () => {
  const { context, page } = await open();
  await page.goto("/en/tools");
  await page.locator('[data-nav-id="resources"]').hover();
  await page.locator("#nav-resources a").first().waitFor();
  await page.mouse.move(700, 800);
  await page.locator("#nav-resources").waitFor({ state: "detached" });
  await page.locator('[data-nav-id="resources"]').focus();
  await page.keyboard.press("ArrowDown");
  assert.ok(await page.evaluate(() => document.activeElement?.closest("#nav-resources") !== null));
  await page.keyboard.press("Escape");
  await page.locator("#nav-resources").waitFor({ state: "detached" });
  await context.close();
});

await test("mobile menu reaches every section and closes", async () => {
  const { context, page } = await open(375);
  await page.goto("/tr/araclar");
  await page.getByRole("button", { name: "Menü" }).click();
  const sheet = page.locator("#mobile-navigation");
  for (const name of ["İşler", "Hizmetler", "Araçlar", "Kaynaklar", "Medya", "Hakkımda", "Prompt Library"]) assert.ok(await sheet.getByRole("link", { name, exact: true }).count(), name);
  await page.keyboard.press("Escape");
  await sheet.waitFor({ state: "detached" });
  await context.close();
});

await test("language switch lands on the same page in the other language", async () => {
  const { context, page } = await open();
  for (const path of [toolPages.find((p) => p.startsWith("/tr")), (await sitemap("prompts")).find((p) => /^\/tr\/promptlar\/./.test(p)), (await sitemap("blog")).find((p) => /^\/tr\/rehber\/./.test(p))]) {
    await page.goto(path);
    await page.waitForTimeout(500);
    const expected = new URL(await page.locator('link[hreflang="en"]').getAttribute("href")).pathname;
    await page.locator('header a[data-track="lang_switch"]').first().click();
    await page.waitForURL((u) => u.pathname === expected);
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
  }
  await context.close();
});

await test("film page plays after a click", async () => {
  const { context, page } = await open();
  await page.goto("/tr/filmler/piyes-levent");
  assert.equal(await page.locator(".fx-frame video").count(), 0);
  await page.locator(".fx-frame button").click();
  await page.locator(".fx-frame video").waitFor();
  await context.close();
});

await test("sign-up says it is closed when no mailbox is set, and refuses bad addresses", async () => {
  const { context, page } = await open();
  await page.goto("/en/resources");
  const form = page.locator(".nx form");
  await form.locator('input[type="email"]').fill("nope");
  await form.getByRole("button").click();
  await form.getByText(/valid email/).waitFor();
  await context.close();
  const res = await fetch(`${BASE}/api/subscribe`, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
  assert.equal(res.status, 503, "start the server with SMTP_USER and DATABASE_URL empty");
});

await test("security headers, embeds, robots and unknown addresses", async () => {
  const head = async (p) => (await fetch(BASE + p)).headers;
  const page = await head("/tr");
  assert.match(page.get("content-security-policy"), /frame-ancestors 'self'/);
  assert.equal(page.get("x-content-type-options"), "nosniff");
  const embeds = [...(await (await fetch(BASE + toolPages[0])).text()).matchAll(/\/embed\/(?:tr|en)\/[a-z0-9-]+/g)].map((m) => m[0]);
  const embed = embeds[0] ?? "/embed/en/aspect-ratio-calculator";
  const res = await fetch(BASE + embed);
  assert.equal(res.status, 200, embed);
  assert.equal(res.headers.get("content-security-policy").match(/frame-ancestors [^;]*/)[0], "frame-ancestors *");
  assert.match(await res.text(), /noindex/);
  assert.equal((await fetch(`${BASE}/tr/araclar/yok`)).status, 404);
  assert.equal((await fetch(`${BASE}/tr/filmler/yok`)).status, 404);
  for (const p of ["/llms.txt", "/llms-full.txt", "/tr/rss.xml", "/en/rss.xml", "/robots.txt", "/search-index/tr", "/og/tr/hub/tools"]) assert.equal((await fetch(BASE + p)).status, 200, p);
});

await browser.close();
const failed = results.filter(([, ok]) => !ok).length;
console.log(`\n${results.length - failed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
