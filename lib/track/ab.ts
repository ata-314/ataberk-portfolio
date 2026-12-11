// The A/B test's id and browser plumbing, kept apart from content/ab.ts so the
// client tracker doesn't pull the site copy into its bundle.

export const AB_ID = "hero1";
const KEY = `ab_${AB_ID}`; // localStorage

/** The browser's variant tag ("hero1:b"), or null before assignment / on the server. */
export function abTag(): string | null {
  if (typeof document === "undefined") return null;
  const v = document.documentElement.dataset.abHero;
  return v === "a" || v === "b" ? `${AB_ID}:${v}` : null;
}

// Runs in <head> before first paint on every page: ?ab=a|b forces a variant (for
// previews and the heatmap screenshots), otherwise the stored one, otherwise a coin flip. Crawlers, headless
// browsers and Lighthouse always get A, so search engines index the original copy.
export const abScript = `try{var k="${KEY}",q=new URLSearchParams(location.search).get("ab"),v=localStorage.getItem(k);if(q==="a"||q==="b")v=q;else if(navigator.webdriver||/bot|crawl|spider|lighthouse|headless|preview/i.test(navigator.userAgent))v="a";else if(v!=="a"&&v!=="b")v=Math.random()<.5?"a":"b";localStorage.setItem(k,v);document.documentElement.dataset.abHero=v}catch(e){}`;
