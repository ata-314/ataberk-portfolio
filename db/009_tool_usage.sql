-- Daily counters of the optional model-backed tool features (app/api/tools/ai).
-- One row per day, network and task; only the count is kept. No prompt text and
-- no image is ever written here. `network` is the salted hash from
-- lib/track/network.ts, never an IP address.
create table if not exists tool_usage (
  day date not null,
  network text not null,
  task text not null,
  count integer not null default 0,
  primary key (day, network, task)
);
create index if not exists tool_usage_day_idx on tool_usage (day);
