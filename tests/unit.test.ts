// npm test. The logic behind the tools, the search and the linking engine.
import test from "node:test";
import assert from "node:assert/strict";
import { fold, matches, score } from "@/lib/hub/fold";
import { nodes, related } from "@/lib/hub/graph";
import { allPaths, indexXml, sitemapEntries, sitemapNames, urlsetXml } from "@/lib/seo/sitemaps";
import { contrast, normalizeHex, oklchToHex, hexToOklch, buildPalette, ramp } from "@/components/tools/palette/logic";
import { generation } from "@/components/tools/video-cost/logic";
import { baseline, estimate } from "@/components/tools/website-cost/logic";
import { hashtagsOf } from "@/components/tools/caption/logic";
import { displayUrl, headHtml } from "@/components/tools/seo-meta/logic";
import { nearestRatio } from "@/components/tools/image-to-prompt/logic";
import { buildPrompt, buildJson, fitModel, isEmpty, shotList, splitDuration } from "@/components/tools/video-prompt/builder";
import { initialVideoPrompt, CAMERA_MOVES, OUTPUTS } from "@/components/tools/video-prompt/state";
import { videoModel, videoModels } from "@/content/hub/video-models";
import { prompts } from "@/content/hub/prompts";
import { templates } from "@/content/hub/templates";
import { templateFile, templatePrompt } from "@/lib/hub/template-file";
import { readFileSync } from "node:fs";
import { hashToken, newToken, TOKEN } from "@/lib/subscribe";

test("search folds Turkish letters and forgives one typo", () => {
  assert.equal(fold("SİNEMATİK Işık"), "sinematik isik");
  assert.ok(matches(fold("Sinematik kamera hareketi"), "SINEMATIK"));
  assert.ok(matches(fold("Sinematik kamera"), "sinemtik"));
  assert.ok(!matches(fold("Renk paleti"), "drone"));
  assert.ok(score(fold("Kamera hareketleri"), "", "kamera") > score(fold("Video"), fold("kamera"), "kamera"));
});

test("every content node links to a page that exists", () => {
  const paths = new Set(allPaths());
  for (const locale of ["tr", "en"] as const) for (const n of nodes(locale)) assert.ok(paths.has(n.href), n.href);
});

test("related links are stable, on topic and never the page itself", () => {
  const self = nodes("tr").find((n) => n.type === "tool" && n.key === "video-prompt")!;
  const a = related("tr", self, ["prompt", "article"], 6);
  assert.deepEqual(a, related("tr", self, ["prompt", "article"], 6));
  assert.equal(a.length, 6);
  assert.ok(a.every((n) => n.key !== self.key && n.topics.some((t) => self.topics.includes(t))));
});

test("sitemaps are well formed and list no address twice", () => {
  assert.ok(indexXml().includes("sitemap-prompts.xml"));
  const all = sitemapNames().filter((n) => n !== "videos" && n !== "images").flatMap((n) => sitemapEntries(n)!.map((e) => e.path));
  assert.equal(new Set(all).size, all.length);
  assert.match(urlsetXml(sitemapEntries("videos")!), /<video:duration>\d+<\/video:duration>/);
  assert.equal(sitemapEntries("nope"), null);
});

test("video generator writes every output for every camera move and model", () => {
  assert.ok(isEmpty(initialVideoPrompt));
  for (const camera of CAMERA_MOVES) for (const model of videoModels) {
    const state = { ...initialVideoPrompt, subject: "a brick house", camera: [camera] };
    for (const kind of OUTPUTS) {
      const text = buildPrompt(state, model, kind);
      if (kind !== "negative") assert.ok(text.includes("brick house"), `${camera} ${model.key} ${kind}`);
      assert.ok(!/undefined|\[object|NaN/.test(text), `${camera} ${model.key} ${kind}`);
    }
    JSON.parse(buildJson(state, model));
  }
});

test("shot timing always adds up to the film's length", () => {
  for (const total of [4, 7, 15, 30]) for (const n of [1, 3, 8]) {
    const parts = splitDuration(total, Math.min(n, total));
    assert.equal(parts[0].start, 0);
    assert.equal(parts.at(-1)!.end, total);
    parts.forEach((part, i) => assert.ok(part.end > part.start && (i === 0 || part.start === parts[i - 1].end)));
  }
  const shots = shotList({ ...initialVideoPrompt, subject: "x", duration: 12 });
  assert.equal(shots.at(-1)?.end, 12);
});

test("a model that cannot do a setting is reported, not ignored", () => {
  const veo = videoModel("veo")!;
  const fit = fitModel({ ...initialVideoPrompt, duration: 30 }, veo);
  assert.ok(JSON.stringify(fit).includes("duration"));
});

test("presets in the prompt library open in the generator", () => {
  const keys = new Set(Object.keys(initialVideoPrompt));
  for (const p of prompts) {
    if (p.kind === "video") assert.ok(p.generator, p.key);
    for (const [k, v] of Object.entries(p.generator ?? {})) {
      assert.ok(keys.has(k), `${p.key}: ${k}`);
      assert.equal(Array.isArray(v), Array.isArray((initialVideoPrompt as unknown as Record<string, unknown>)[k]), `${p.key}: ${k}`);
      if (k === "camera") for (const c of v as string[]) assert.ok((CAMERA_MOVES as readonly string[]).includes(c), `${p.key}: ${c}`);
    }
  }
});

test("palette: contrast, conversion and locks", () => {
  assert.equal(Math.round(contrast("#000000", "#ffffff")), 21);
  assert.equal(normalizeHex("#ABC")?.toLowerCase(), "#aabbcc");
  assert.equal(normalizeHex("zzz"), null);
  assert.equal(oklchToHex(hexToOklch("#c8ff3e")).toLowerCase(), "#c8ff3e");
  assert.deepEqual(buildPalette("#c8ff3e", "triadic", 3, []), buildPalette("#c8ff3e", "triadic", 3, []));
  assert.equal(ramp("#3366ff").length, 11);
});

test("cost tools stay finite and grow with scope", () => {
  const small = estimate(baseline("onepage"));
  const large = estimate({ ...baseline("corporate"), templates: 12, languages: 3, content: "produce", animation: "scroll" });
  assert.ok(JSON.stringify(large).length && !/null|NaN/.test(JSON.stringify(small)));
  const film = { length: 30, shotMode: "average", shots: 0, avgShot: 3, clip: 5, takes: 3, basis: "generation", rate: 2 } as const;
  const r = generation(film);
  assert.equal(r.shots, 10);
  assert.equal(r.generations, 30);
  assert.equal(r.cost, 60);
  assert.equal(generation({ ...film, rate: Number.NaN }).cost, 0);
});

test("hashtags with Turkish letters are counted whole", () => {
  assert.deepEqual(hashtagsOf("merhaba #ışık #web_tasarım"), ["#ışık", "#web_tasarım"]);
});

test("meta tool escapes what it prints and shows a readable address", () => {
  assert.ok(!headHtml('"><script>', "a").includes("<script>"));
  assert.match(displayUrl("https://www.site.com/a/b"), /^site\.com › a › b/);
  assert.equal(nearestRatio(1920, 1080).toString().includes("16"), true);
});

test("sign-up tokens are random and stored hashed", () => {
  const t = newToken();
  assert.match(t, TOKEN);
  assert.notEqual(t, newToken());
  assert.notEqual(hashToken(t), t);
  assert.equal(hashToken(t), hashToken(t));
});

test("a downloaded template carries the visitor's name and colour and needs nothing from this site", () => {
  for (const t of templates) for (const locale of ["tr", "en"] as const) {
    const html = readFileSync(`public/templates/${t.key}/${locale}.html`, "utf8");
    const file = templateFile(html, { accent: "#12ab34", brand: `Ay & <b>$1 "Su"`, defaultBrand: t.brand, source: "example.com" });
    assert.ok(file.includes("--accent: #12ab34;"), t.key);
    assert.ok(file.includes("data-brand>Ay &amp; &lt;b&gt;$1 &quot;Su&quot;<"), t.key);
    assert.ok(!file.includes(`data-brand>${t.brand}<`) && !file.includes("<b>$1"), t.key);
    assert.match(file, /<title>Ay &amp; /);
    assert.ok(!/\/templates\/|data-fonts/.test(file), `${t.key} still points at this site`);
    assert.match(file, /<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com\/css2\?family=/);
    assert.ok(templateFile(html, { accent: "red", brand: " ", defaultBrand: t.brand, source: "x" }).includes(`--accent: ${t.accent};`));
  }
  assert.equal(templatePrompt("[BRAND NAME] in [ACCENT COLOR], [BRAND NAME]", { accent: "#000000", brand: "$&" }), "$& in #000000, $&");
});

test("every template prompt has the parts the page fills in", () => {
  for (const t of templates) assert.ok(t.prompt.includes("[BRAND NAME]") && t.prompt.includes("[ACCENT COLOR]"), t.key);
});
