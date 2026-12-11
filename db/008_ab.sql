-- A/B test variant per page view and click ("hero1:a", "hero1:b"; content/ab.ts).
-- Actions carry it in events.data.ab.
alter table visits add column if not exists ab text;
alter table clicks add column if not exists ab text;
create index if not exists visits_ab_idx on visits (ab, created_at desc) where ab is not null;
