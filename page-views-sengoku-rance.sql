-- Run in Supabase SQL Editor after the original page-views.sql setup.
begin;

alter table haniho_metrics.page_views
  drop constraint if exists page_views_page_check,
  add constraint page_views_page_check check (page in (
    'index', 'vote', 'amayui-castle-meister', 'blades-of-jianghu',
    'gloria-union', 'kichikuou-rance', 'rance-x', 'renalith-saga',
    'sengoku-rance', 'vestaria-saga-i-plus', 'vestaria-saga-ii-remake'
  ));

commit;
