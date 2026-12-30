-- Run in Supabase SQL Editor after the original page-views.sql setup.
begin;

alter table haniho_metrics.page_views
  drop constraint if exists page_views_page_check,
  add constraint page_views_page_check check (page in (
    'index', 'vote', 'amayui-castle-meister', 'aoishiro-hd-remaster', 'baldr-heart', 'blades-of-jianghu', 'daiteikoku', 'ef-the-first-tale', 'ef-the-latter-tale',
    'gloria-union', 'kichikuou-rance', 'kuon-no-kanata', 'legend-of-mortal', 'muv-luv-alternative', 'rance-03', 'rance-quest-magnum', 'rance-x',
    'renalith-saga', 'sengoku-rance', 'the-hungry-lamb', 'the-weeping-swan', 'vestaria-saga-i-plus',
    'vestaria-saga-ii-remake'
  ));

commit;
