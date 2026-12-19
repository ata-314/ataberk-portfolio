-- Email sign-up for news of new prompts, tools and resources (app/api/subscribe).
-- Double opt-in: a row is created unconfirmed and only counts once the link in
-- the confirmation mail is opened. Tokens are stored hashed. Unconfirmed rows
-- older than 7 days may be purged. Additive: touches no existing table.
create table if not exists subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  locale text not null default 'tr',
  source text,
  token_hash text not null,
  network text,
  created_at timestamptz not null default now(),
  confirmed_at timestamptz,
  unsubscribed_at timestamptz
);
create unique index if not exists subscribers_email_idx on subscribers (lower(email));
create index if not exists subscribers_token_idx on subscribers (token_hash);
create index if not exists subscribers_network_idx on subscribers (network, created_at);
