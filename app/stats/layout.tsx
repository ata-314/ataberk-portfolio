import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { Suspense } from "react";
import { isSignedIn } from "@/lib/track/auth";
import { sql } from "@/lib/track/db";
import { Palette } from "./palette";
import { Ambient, HEAD_SCRIPT, SessionMarks, Sidebar, SignIn } from "./ui";
import "./stats.css";

// Private visitor stats: its own root layout, kept out of the site's look and of search.
// The site's display face for headings and figures, Apple's system face for text.
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = { title: "İstatistik · Ataberk Soylu", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function StatsLayout({ children }: { children: React.ReactNode }) {
  const signedIn = await isSignedIn();
  let badges = { messages: 0, live: 0 };
  if (signedIn) {
    const [row] = (await sql()`select
      (select count(*)::int from messages where created_at > now() - interval '7 days') as messages,
      (select count(distinct visitor)::int from (
        select visitor from visits where created_at > now() - interval '30 minutes'
          and created_at + make_interval(secs => coalesce(duration_s, 0)) > now() - interval '90 seconds'
        union all select visitor from events where created_at > now() - interval '3 minutes'
      ) x) as live`) as { messages: number; live: number }[];
    badges = row;
  }
  return (
    <html lang="tr" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      </head>
      <body>
        {!signedIn ? (
          <SignIn />
        ) : (
          <div className="sx shell">
            <Ambient />
            <div className="sx-intro" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo.png" alt="" />
              <span className="sx-intro-line"><i /></span>
            </div>
            <SessionMarks />
            <Suspense>
              <Sidebar newMessages={badges.messages} live={badges.live} />
              <Palette />
            </Suspense>
            <main className="sx-main">{children}</main>
          </div>
        )}
      </body>
    </html>
  );
}
