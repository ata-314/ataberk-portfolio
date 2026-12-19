import { sql } from "@/lib/track/db";
import { BASE_URL } from "@/lib/url";
import { sectionPath } from "@/lib/hub/sections";
import { hashToken, subscribeOn, TOKEN } from "@/lib/subscribe";

// The confirm link of the sign-up mails. Lands on the resources page with a
// short notice (components/hub/ResourcePages.tsx reads ?sub=).
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  const back = (locale: "tr" | "en", state: string) => Response.redirect(`${BASE_URL}${sectionPath("resources", locale)}?sub=${state}`, 303);
  if (!subscribeOn() || !TOKEN.test(token)) return back("tr", "invalid");
  try {
    const rows = (await sql()`update subscribers set confirmed_at = coalesce(confirmed_at, now())
      where unsubscribed_at is null and token_hash = ${hashToken(token)} returning locale`) as { locale: string }[];
    if (!rows.length) return back("tr", "invalid");
    return back(rows[0].locale === "en" ? "en" : "tr", "confirm");
  } catch (error) {
    console.error("subscribe confirm failed", error instanceof Error ? error.message : error);
    return back("tr", "invalid");
  }
}
