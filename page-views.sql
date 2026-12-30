begin;

create schema if not exists haniho_metrics;

create table if not exists haniho_metrics.page_views (
  page text primary key,
  total bigint not null default 0 check (total >= 0)
);

-- Page allowlist: kept as a named constraint so re-running this script updates it.
alter table haniho_metrics.page_views drop constraint if exists page_views_page_check;
alter table haniho_metrics.page_views add constraint page_views_page_check check (page in (
  'index', 'vote', 'amayui-castle-meister', 'aoishiro-hd-remaster', 'baldr-heart', 'blades-of-jianghu', 'daiteikoku', 'ef-the-first-tale', 'ef-the-latter-tale', 'gloria-union',
  'kichikuou-rance', 'kuon-no-kanata', 'legend-of-mortal', 'muv-luv-alternative', 'rance-03', 'rance-quest-magnum', 'rance-x', 'renalith-saga', 'sengoku-rance', 'the-hungry-lamb', 'the-weeping-swan', 'vestaria-saga-i-plus',
  'vestaria-saga-ii-remake'
));

alter table haniho_metrics.page_views enable row level security;

create or replace function public.haniho_record_page_view(page text)
returns bigint
language sql
security definer set search_path = ''
as $$
  insert into haniho_metrics.page_views as views (page, total)
  values ($1, 1)
  on conflict on constraint page_views_pkey
  do update set total = views.total + 1
  returning total;
$$;

revoke all on function public.haniho_record_page_view(text) from public, anon, authenticated;
grant execute on function public.haniho_record_page_view(text) to anon, authenticated;

commit;
