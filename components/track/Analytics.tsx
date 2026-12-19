"use client";

import { useEffect } from "react";
import Script from "next/script";
import { useConsent } from "@/lib/track/consent";

// Third-party measurement, each loaded only when its id is set in the
// environment (never invented in code; see .env.example and
// docs/ANALYTICS-SETUP.md):
// - Google Analytics 4 and Microsoft Clarity set cookies of their own, so they
//   load only after the visitor has said yes in the cookie notice ("granted").
// - Vercel Web Analytics and Speed Insights are cookieless; they follow the
//   site's own statistics: on unless the visitor turned statistics off.
// The site's own first-party statistics (Tracker.tsx) are separate from this.

const GA = process.env.NEXT_PUBLIC_GA_ID;
const CLARITY = process.env.NEXT_PUBLIC_CLARITY_ID;
const VERCEL = process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === "1";
const SPEED = process.env.NEXT_PUBLIC_VERCEL_SPEED_INSIGHTS === "1";
const ID = /^[A-Za-z0-9_-]{4,40}$/;

export function Analytics() {
  const consent = useConsent();
  const yes = consent === "granted";
  const on = consent !== "denied";

  // Consent withdrawn after the scripts loaded: tell GA to stop storing.
  useEffect(() => {
    const gtag = (window as Window & { gtag?: (...a: unknown[]) => void }).gtag;
    if (typeof gtag === "function") gtag("consent", "update", { analytics_storage: yes ? "granted" : "denied" });
  }, [yes]);

  return (
    <>
      {GA && ID.test(GA) && yes && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="lazyOnload" />
          <Script id="ga4" strategy="lazyOnload">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag("js",new Date());gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"granted"});gtag("config","${GA}",{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {CLARITY && ID.test(CLARITY) && yes && (
        <Script id="clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${CLARITY}");`}
        </Script>
      )}
      {VERCEL && on && <Script src="/_vercel/insights/script.js" strategy="lazyOnload" />}
      {SPEED && on && <Script src="/_vercel/speed-insights/script.js" strategy="lazyOnload" />}
    </>
  );
}
