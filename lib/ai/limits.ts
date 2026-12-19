import { sql } from "@/lib/track/db";
import { networkOf } from "@/lib/track/network";
import { isBot } from "@/lib/track/ua";
import { limitFrom, type Task } from "./validate";

// Abuse and cost control for the model-backed features: a bot check, a daily
// limit per network and a daily limit for all visitors together. Counters live
// in tool_usage (db/009_tool_usage.sql): day, network hash, task, count.
// Nothing a visitor typed and no image is written to the database.
//
// The limiter fails CLOSED: with no network hash (IP_SALT unset), no
// DATABASE_URL, a missing table or any database error it answers "off", so a
// model call is never made without a counted reservation.

export type Verdict = "ok" | "limit" | "off";

export const limits = () => ({
  perNetwork: limitFrom(process.env.AI_DAILY_LIMIT, 10),
  global: limitFrom(process.env.AI_GLOBAL_DAILY_LIMIT, 300),
});

export const botRequest = (request: Request) => isBot(request.headers.get("user-agent") ?? "");

// Counts this request against today's totals and says whether it may run.
// One statement: the totals are read and the row is written together, and the
// row is only written while both totals are under their limits. The request is
// counted before the model is called, so failed calls use up the allowance too.
export async function reserve(request: Request, task: Task): Promise<Verdict> {
  try {
    const network = networkOf(request);
    if (!network || !process.env.DATABASE_URL) return "off";
    const { perNetwork, global } = limits();
    if (perNetwork < 1 || global < 1) return "limit";

    const rows = (await sql()`
      with today as (select (now() at time zone 'utc')::date as day),
      totals as (
        select coalesce(sum(u.count) filter (where u.network = ${network}::text), 0)::int as mine,
               coalesce(sum(u.count), 0)::int as everyone
        from today left join tool_usage u on u.day = today.day
      ),
      counted as (
        insert into tool_usage (day, network, task, count)
        select today.day, ${network}::text, ${task}::text, 1 from today, totals
        where totals.mine < ${perNetwork}::int and totals.everyone < ${global}::int
        on conflict (day, network, task) do update set count = tool_usage.count + 1
        returning 1
      )
      select (select count(*) from counted)::int as counted`) as { counted: number }[];

    if (!Array.isArray(rows) || rows.length !== 1) return "off";
    return rows[0].counted === 1 ? "ok" : "limit";
  } catch (e) {
    console.error(`[ai] limiter unavailable: ${e instanceof Error ? e.name : "unknown"}`);
    return "off";
  }
}
