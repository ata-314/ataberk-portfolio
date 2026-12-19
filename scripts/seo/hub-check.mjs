import { chromium } from "playwright";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const baseURL = process.argv[2] ?? "http://127.0.0.1:3379";
const browser = await chromium.launch();
try {
  for (const width of [375, 768, 1440]) {
    const page = await browser.newPage({
      baseURL,
      viewport: { width, height: 850 },
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(7000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    async function check(path) {
      assert.equal((await page.goto(path)).status(), 200, path);
      await page.waitForLoadState("networkidle");
      assert.equal(await page.locator("h1").count(), 1, path);
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        path,
      );
      console.log(width, path);
    }
    for (const path of [
      "/tr/kaynaklar/cekim-plani-sablonu",
      "/en/resources/shot-list-template",
      "/tr/kaynaklar/otomasyon-test-listesi",
      "/en/resources/automation-test-checklist",
    ]) {
      await check(path);
      const link = page.locator("a[download]");
      const [file] = await Promise.all([
        page.waitForEvent("download"),
        link.click(),
      ]);
      const name =
        path.includes("shot") || path.includes("cekim")
          ? "shot-list.csv"
          : "workflow-tests.md";
      assert.equal(file.suggestedFilename(), name);
      assert.deepEqual(
        await readFile(await file.path()),
        await readFile("public/downloads/" + name),
      );
    }
    for (const path of [
      "/tr/yapay-zeka-araclari/karsilastirma/make-mi-n8n-mi",
      "/en/ai-tools/compare/make-vs-n8n",
    ]) {
      await check(path);
      assert.equal(await page.locator("table tbody tr").count(), 3);
    }
    await check("/en/tools/image-to-prompt");
    await page
      .locator('input[type="file"]')
      .setInputFiles("public/brand/logo.png");
    await page.locator(".tk-result-body pre").waitFor();
    await check("/tr/araclar/ai-video-prompt-olusturucu");
    await page.locator(".vp-presets button").first().click();
    await page.getByRole("tab", { name: "JSON", exact: true }).click();
    const [file] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("button", { name: "JSON indir" }).click(),
    ]);
    const content = JSON.parse(await readFile(await file.path(), "utf8"));
    assert.deepEqual(
      content,
      JSON.parse(await page.locator(".vp-body pre").innerText()),
    );
    assert.ok(Object.keys(content).length);
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
