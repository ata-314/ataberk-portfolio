-- Click and scroll maps on /stats (components/track/Tracker.tsx → /api/t).
-- A click is stored where it landed: across the window (x, 0-1), down the whole page
-- (py, 0-1 of the document height) and in the window (vy), with the layout it was made
-- in (d = desktop ≥ 900 px wide, m = mobile), what was clicked and whether it was
-- clickable at all ("dead" clicks). Nothing typed is stored.
create table if not exists clicks (
  id         bigserial primary key,
  visit      uuid,
  visitor    text not null,
  path       text not null,
  layout     text not null,
  x          real not null,
  py         real not null,
  vy         real,
  doc_h      integer,
  vw         integer,
  label      text,
  kind       text,
  href       text,
  dead       boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists clicks_path_idx on clicks (path, created_at desc);
create index if not exists clicks_created_idx on clicks (created_at desc);

-- Seconds the middle of the window spent in each twentieth of the page (attention map).
alter table visits add column if not exists attention integer[];
