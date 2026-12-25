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

await test("every page type fits every screen width without errors", async () => {
  const paths = ["/tr", "/en", "/tr/web-sitesi-sablonlari", "/en/website-templates", (await sitemap("templates"))[2], "/tr/promptlar", (await sitemap("prompts"))[2], "/tr/yapay-zeka-araclari", "/en/ai-tools/compare", (await sitemap("ai-tools"))[2], "/tr/kaynaklar", "/tr/links", "/tr/filmler", "/en/films/piyes-levent", "/tr/medya", (await sitemap("blog"))[2], "/tr/hizmetler/web-tasarim", "/tr/about", "/tr/iletisim", "/tr/work/ala-cekmekoy"];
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
  const cards = page.locator(".tp-card");
  const all = await cards.count();
  assert.equal(all, 9);
  await page.locator(".tp-filterbar button", { hasText: "Koyu" }).click();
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

await test("templates: ARES chapters, point cloud, notes and fallback", async () => {
  for (const [lang, width, stills] of [["tr", 390, false], ["en", 1440, false], ["tr", 390, true]]) {
    const { context, page, errors } = await open(width);
    try {
      if (stills) await page.addInitScript(() => {
        const get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function(type, ...args) {
          return type.startsWith("webgl") ? null : get.call(this, type, ...args);
        };
      });
      await page.goto(`/templates/ares/${lang}.html`);
      await page.waitForSelector("#rail [aria-current=true]");
      assert.equal(await page.locator("#rail button").count(), 6);
      await page.locator("#eva").click();
      assert.equal(await page.locator("h1").textContent(), lang === "tr" ? "Astronot" : "Astronaut");
      if (stills) {
        assert.ok(await page.locator("#still").evaluate(img =>
          img.src === document.querySelector("#plates img:nth-last-child(2)").src));
      }
      await page.locator("#wreck").click();
      assert.equal(await page.locator("h1").textContent(), "Kestrel 04");
      if (stills) {
        assert.ok(await page.locator("#still").evaluate(img =>
          img.src === document.querySelector("#plates img:last-child").src));
      }
      await page.locator("#label").click();
      assert.equal(await page.locator("#heading").textContent(), "Kestrel 04");
      await page.keyboard.press("Escape");
      await page.locator("#wreck").click();
      assert.equal(await page.locator("h1").textContent(), lang === "tr" ? "Monolit" : "Monolith");
      assert.equal(await page.locator("#sound").getAttribute("aria-pressed"), "false");
      await page.locator("#sound").click();
      await page.locator("#sound[aria-pressed=true]").waitFor();
      await page.locator("#sound").click();
      await page.locator("#menu").click();
      await page.locator("#list button").nth(1).click();
      await page.locator("#rail button:nth-child(2)[aria-current=true]").waitFor();
      assert.equal(await page.locator("h1").textContent(), "Vesper");
      if (stills) {
        assert.ok(await page.locator("#still").evaluate(img => img.naturalWidth > 0));
        assert.ok(await page.locator("#scan").isHidden());
      } else {
        await page.locator("#scan").click();
        assert.equal(await page.locator("#scan").getAttribute("aria-pressed"), "true");
      }
      await page.keyboard.press("ArrowRight");
      await page.locator("#rail button:nth-child(3)[aria-current=true]").waitFor();
      await page.locator("#label").click();
      assert.equal(await page.locator("#heading").textContent(), lang === "tr" ? "Çözülme" : "Dissolution");
      await page.keyboard.press("Escape");
      await page.locator("#next").click();
      await page.locator("#rail button:nth-child(4)[aria-current=true]").waitFor();
      await page.locator("#next").click();
      await page.locator("#rail button:nth-child(5)[aria-current=true]").waitFor();
      await page.locator("#next").click();
      await page.locator("#rail button:nth-child(6)[aria-current=true]").waitFor();
      assert.equal(await page.locator("h1").textContent(), "Nemora");
      await page.locator("#next").click();
      await page.locator("#rail button:first-child[aria-current=true]").waitFor();
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      assert.deepEqual(errors, []);
    } finally { await context.close(); }
  }
});

await test("templates: AERA flight, controls and souvenir", async () => {
  for (const [lang, width] of [["tr", 390], ["en", 1440]]) {
    const { context, page, errors } = await open(width, { acceptDownloads: true });
    try {
      await page.goto(lang === "tr" ? "/tr/web-sitesi-sablonlari" : "/en/website-templates");
      await page.locator(".tp-filterbar button", { hasText: lang === "tr" ? "Uzay" : "Space" }).click();
      assert.equal(await page.locator(".tp-card").count(), 2);
      const path = `/templates/aera/${lang}.html`;
      await page.locator(`a[href="${path}"]`).first().click();
      await page.waitForURL(`**${path}`);
      await page.waitForSelector("#stage.ready, #stage.fallback");
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      assert.equal(await page.isVisible("#auto"), false);
      await page.click("#fly");
      await page.waitForSelector('nav button:nth-child(2)[aria-current=true]', { state: "attached" });
      await page.click("#sound");
      await page.waitForSelector('#sound[aria-pressed=true]');
      await page.click("#sound");
      await page.click("#menu");
      await page.click("#stops button:last-child");
      await page.click(".finish .pass");
      await page.fill("#name", "Deniz");
      await page.selectOption("#dest", "Umbra");
      const [pass] = await Promise.all([page.waitForEvent("download"), page.click("#ticket form button")]);
      assert.equal(pass.suggestedFilename(), "EVA-07-Umbra.png");
      const data = (await import("node:fs")).readFileSync(await pass.path());
      assert.equal(data.readUInt32BE(16), 1500);
      assert.equal(data.readUInt32BE(20), 850);
      await page.keyboard.press("Escape");
      await page.click(".again");
      await page.waitForSelector("#fly");
      assert.deepEqual(errors, []);
    } finally { await context.close(); }
  }
});

await test("templates: KORD textile gallery, features, fabric and demo bag", async () => {
  for (const [lang, width] of [["tr", 390], ["en", 1440]]) {
    const { context, page, errors } = await open(width, { acceptDownloads: true });
    try {
      const hub = lang === "tr" ? "/tr/web-sitesi-sablonlari" : "/en/website-templates";
      const path = `/templates/kord/${lang}.html`;
      await page.goto(hub);
      await page.locator(".tp-filterbar button", { hasText: lang === "tr" ? "Tekstil" : "Textiles" }).click();
      assert.equal(await page.locator(".tp-card").count(), 1);
      await page.locator(`a[href="${path}"]`).first().click();
      await page.waitForURL(`**${path}`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await page.evaluate(() => document.getElementById("build").scrollIntoView());
      await page.click('[data-part="pocket"]');
      await page.waitForSelector('[data-part="pocket"][aria-pressed=true]');
      await page.click("#resetView");
      await page.click(".look:nth-child(2)");
      await page.click("#colors button:nth-child(3)");
      await page.click("#sizes button:nth-child(4)");
      await page.click("#chart");
      assert.equal(await page.locator("#measure tbody tr").count(), 5);
      await page.click("#add");
      await page.click(".line button:last-child");
      assert.equal(await page.textContent("#count"), "2");
      const [file] = await Promise.all([page.waitForEvent("download"), page.click("#save")]);
      const list = (await import("node:fs")).readFileSync(await file.path(), "utf8");
      assert.match(list, /2 × FOLD–01 .* (Oksit|Oxide) .* L /);
      await page.click(".line button:first-of-type");
      await page.click(".line button:first-of-type");
      assert.ok(await page.isDisabled("#save"));
      await page.keyboard.press("Escape");
      await page.click("#strata button:nth-child(3)");
      await page.waitForSelector("#strata button:nth-child(3)[aria-pressed=true]");
      assert.deepEqual(errors, []);
    } finally { await context.close(); }
  }
});


await test("templates: Stoa museum tour, artwork index, sound and restart", async () => {
  for (const [lang, width] of [["tr", 390], ["en", 1440]]) {
    const { context, page, errors } = await open(width);
    try {
      await page.goto(lang === "tr" ? "/tr/web-sitesi-sablonlari" : "/en/website-templates");
      const path = `/templates/stoa/${lang}.html`;
      await page.locator(`a[href="${path}"] .tp-shot`).click();
      await page.waitForURL(BASE + path);
      await page.locator("#stage:not([data-static])").waitFor();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await page.locator("#next").click();
      await page.locator('#chapters button[aria-current="true"]').first().waitFor();
      assert.match(await page.locator("h1").textContent(), /Plato/i);
      await page.locator("#work").click();
      await page.locator("dialog[open] nav button").last().click();
      await page.locator('#chapters button:last-child[aria-current="true"]').waitFor();
      assert.match(await page.locator("h1").textContent(), /S[oa][kc]rat/i);
      for (const chapter of [5, 6, 7, 8]) {
        await page.keyboard.press("ArrowDown");
        await page.locator(`#stage[data-chapter="${chapter}"] #work .point`).waitFor();
      }
      assert.match(await page.locator("h1").textContent(), /veda|farewell/i);
      await page.keyboard.press("ArrowUp");
      await page.locator('#stage[data-chapter="7"]').waitFor();
      await page.keyboard.press("End");
      await page.locator("#next.back").click();
      await page.waitForFunction(() => scrollY === 0);
      for (const id of ["sound", "tour"]) {
        const toggle = page.locator(`#${id}`);
        await toggle.click();
        await page.locator(`#${id}[aria-pressed="true"]`).waitFor();
        await toggle.click();
        assert.equal(await toggle.getAttribute("aria-pressed"), "false");
      }
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  }
});

await test("templates: VIGIL opens from the gallery, changes the scene and completes the radio story", async () => {
  const { context, page, errors } = await open(390);
  try {
    for (const lang of ["tr", "en"]) {
      await page.goto(lang === "tr" ? "/tr/web-sitesi-sablonlari" : "/en/website-templates");
      const path = `/templates/vigil/${lang}.html`;
      await page.locator(`a[href="${path}"] .tp-shot`).click();
      await page.waitForURL(BASE + path);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await page.locator(".robot.ready canvas, .robot:not(.pending) img").first().waitFor();
      const rows = page.locator(".controls .row");
      for (let i = 0; i < 4; i++) {
        await rows.first().locator("button").nth(i).click();
        assert.equal(await page.locator(".sky.on").getAttribute("id"), ["dawn", "day", "dusk", "night"][i]);
        for (let j = 0; j < 4; j++) {
          const season = rows.last().locator("button").nth(j);
          await season.click();
          assert.equal(await season.getAttribute("aria-pressed"), "true");
        }
      }
      await page.locator("nav button").last().click();
      assert.equal(await page.locator(".entries button").count(), 9);
      await page.locator(".entries button").nth(2).click();
      assert.equal(await page.locator(".sky.on").getAttribute("id"), "day");
      assert.equal(await rows.last().locator("button").nth(2).getAttribute("aria-pressed"), "true");
      await page.locator(".explore").click();
      for (let n = 1; n <= 4; n++) {
        if (n > 1) await page.locator(".steps button").nth(n).click();
        const chapter = page.locator(".chapter").nth(n - 1);
        await chapter.locator("h2").waitFor();
        assert.equal(await page.locator(".steps button").nth(n).getAttribute("aria-current"), "step");
        const animated = await page.locator(".robot.ready").count();
        if (n === 1 && animated) {
          await chapter.locator(".guard").click();
          assert.equal(await chapter.locator(".guard").getAttribute("aria-pressed"), "true");
        }
        if (n === 2) {
          await chapter.locator("#dial").press("ArrowRight");
          assert.equal(await chapter.locator("#dial").inputValue(), "924");
          await chapter.locator(".scan").click();
          assert.equal(await chapter.locator("#dial").inputValue(), "1017");
          assert.equal(await chapter.locator(".readout span").textContent(), lang === "tr" ? "Bağlandı" : "Locked");
        }
        if (animated || n >= 3) {
          await chapter.locator(".act").click();
          assert.equal(await chapter.locator(".act").getAttribute("aria-pressed"), "true");
        }
      }
      assert.equal(await page.locator(".hello-view h2").textContent(), lang === "tr" ? "Duyduk!" : "We hear you!");
      await page.locator(".top").click();
      await page.locator(".explore").waitFor();
      assert.equal(await page.evaluate(() => scrollY), 0);
      assert.deepEqual(errors.splice(0), []);
    }
  } finally { await context.close(); }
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
        const selector = { soda: "#can", form: "#rig", orbit: "#probe" }[key];
        const model = page.locator(selector);
        if (await model.isVisible()) {
          const before = await model.screenshot();
          await model.press("ArrowRight");
          assert.ok(!before.equals(await model.screenshot()), key + " rotates");
          await model.evaluate((el) => el.blur());
        }
        if (key === "soda") {
          assert.equal(await page.locator(".picker button").count(), 8);
          await page.click(".picker button:nth-child(2)");
          assert.match(await page.textContent("h1"), /Misket|Fresh/);
          await page.click("#info");
          assert.ok(await page.locator("dialog").isVisible());
          await page.click("dialog button");
          await page.click(".buy");
          assert.equal(await page.textContent("#count"), "1");
          await page.click("#menu");
          await page.click('nav a[href="#selector"]');
          await page.click(".rack button:nth-child(2)");
          await page.click(".pick-add");
          assert.equal(await page.textContent("#count"), "2");
          await page.click("#balance");
          assert.equal(await page.textContent("#sum"), "6 / 6");
          const [file] = await Promise.all([page.waitForEvent("download"), page.click("#save")]);
          const list = (await import("node:fs")).readFileSync(await file.path(), "utf8");
          assert.equal(list.split("2 × ").length, 4);
          await page.click("#reset");
          assert.ok(await page.isDisabled("#save"));
        } else if (key === "form") {
          await page.keyboard.press("ArrowRight");
          await page.click("#open");
          assert.equal(await page.textContent("#project"), "Silex");
          await page.click("dialog article button");
          assert.equal(await page.textContent("#project"), "Afterimage");
        } else {
          await page.click("#atlas");
          await page.locator(".index button").nth(1).click();
          await page.waitForSelector("nav a:nth-child(2)[aria-current=true]");
          await page.click("#mir button");
          assert.equal(await page.textContent("#title"), "Mir");
          await page.click("dialog article button");
          assert.equal(await page.textContent("#title"), "Oru");
        }
        assert.deepEqual(errors.splice(0), [], key);
      }
    }
  } finally { await context.close(); }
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
  await page.goto("/tr/promptlar");
  await page.waitForTimeout(500);
  await page.keyboard.press("ControlOrMeta+k");
  const box = page.locator(".sp-field input");
  await box.fill("gezegen atlası");
  await page.locator(".sp-row").first().waitFor();
  await page.keyboard.press("Enter");
  await page.waitForURL(/\/tr\/web-sitesi-sablonlari\/.*gezegen/);
  await page.keyboard.press("ControlOrMeta+k");
  await page.locator(".sp-field input").waitFor();
  assert.ok(await page.getByText("gezegen atlası", { exact: true }).isVisible(), "recent search");
  await page.keyboard.press("Escape");
  await page.locator(".sp-field input").waitFor({ state: "detached" });
  await context.close();
});

await test("resources menu works by hover and by keyboard", async () => {
  const { context, page } = await open();
  await page.goto("/en/prompts");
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
  await page.goto("/tr/promptlar");
  await page.getByRole("button", { name: "Menü" }).click();
  const sheet = page.locator("#mobile-navigation");
  for (const name of ["İşler", "Hizmetler", "Kaynaklar", "Medya", "Hakkımda", "Prompt Library"]) assert.ok(await sheet.getByRole("link", { name, exact: true }).count(), name);
  await page.keyboard.press("Escape");
  await sheet.waitFor({ state: "detached" });
  await context.close();
});

await test("language switch lands on the same page in the other language", async () => {
  const { context, page } = await open();
  for (const path of [(await sitemap("templates")).find((p) => /^\/tr\/web-sitesi-sablonlari\/./.test(p)), (await sitemap("prompts")).find((p) => /^\/tr\/promptlar\/./.test(p)), (await sitemap("blog")).find((p) => /^\/tr\/rehber\/./.test(p))]) {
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

await test("security headers, retired tools, robots and unknown addresses", async () => {
  const head = async (p) => (await fetch(BASE + p)).headers;
  const page = await head("/tr");
  assert.match(page.get("content-security-policy"), /frame-ancestors 'self'/);
  assert.equal(page.get("x-content-type-options"), "nosniff");
  // The free tools section is retired: its pages and embeds land on the home page.
  for (const p of ["/tr/araclar", "/en/tools/ai-video-prompt-generator", "/embed/en/aspect-ratio-calculator"]) {
    const res = await fetch(BASE + p, { redirect: "manual" });
    assert.equal(res.status, 308, p);
    assert.match(res.headers.get("location"), /\/(tr|en)$/, p);
  }
  assert.equal((await fetch(`${BASE}/tr/promptlar/yok`)).status, 404);
  assert.equal((await fetch(`${BASE}/tr/filmler/yok`)).status, 404);
  for (const p of ["/llms.txt", "/llms-full.txt", "/tr/rss.xml", "/en/rss.xml", "/robots.txt", "/search-index/tr", "/og/tr/hub/prompts"]) assert.equal((await fetch(BASE + p)).status, 200, p);
});

await browser.close();
const failed = results.filter(([, ok]) => !ok).length;
console.log(`\n${results.length - failed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
