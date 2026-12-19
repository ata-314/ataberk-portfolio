// Tells Bing, Yandex and the other IndexNow engines about every URL in the live
// sitemap (Bing's index also feeds ChatGPT search). Run after a production deploy:
//   node scripts/indexnow.mjs
// The key is public by design: IndexNow checks it at https://www.ataberksoylu.com/<key>.txt.
const KEY = "d2cbf80537db0520716a92c789ae8732";
const HOST = "www.ataberksoylu.com";

// sitemap.xml is an index: collect the page addresses from every map it lists.
const locs = async (url) => [...(await (await fetch(url)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const maps = await locs(`https://${HOST}/sitemap.xml`);
const urls = [...new Set((await Promise.all(maps.map(locs))).flat())].filter((u) => u.startsWith(`https://${HOST}/`));
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} URLs → ${res.status} ${res.statusText}`);
