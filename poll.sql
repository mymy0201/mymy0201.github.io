begin;

create schema if not exists haniho_poll;

create table if not exists haniho_poll.votes (
  voter uuid primary key,
  choice text not null check (choice in ('rance', 'dai', 'baldr', 'meister'))
);

create table if not exists haniho_poll.recommendations (
  id bigint generated always as identity primary key,
  voter uuid not null,
  title text not null check (char_length(title) between 1 and 120 and title ~ '[^[:space:]]'),
  unique (voter, title)
);

alter table haniho_poll.votes enable row level security;
alter table haniho_poll.recommendations enable row level security;

create or replace function public.haniho_cast_vote(voter uuid, choice text)
returns text
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into haniho_poll.votes values ($1, $2) on conflict do nothing;
  return (select votes.choice from haniho_poll.votes where votes.voter = $1);
end;
$$;

create or replace function public.haniho_add_recommendation(voter uuid, title text)
returns boolean
language sql
security definer set search_path = ''
as $$
  insert into haniho_poll.recommendations (voter, title)
  values ($1, btrim($2))
  on conflict do nothing;
  select true;
$$;

create or replace function public.haniho_list_recommendations()
returns jsonb
language sql stable
security definer set search_path = ''
as $$
  select coalesce(jsonb_agg(title order by id desc), '[]'::jsonb)
  from haniho_poll.recommendations;
$$;

revoke all on function public.haniho_cast_vote(uuid, text),
  public.haniho_add_recommendation(uuid, text), public.haniho_list_recommendations()
  from public, anon, authenticated;

grant execute on function public.haniho_cast_vote(uuid, text),
  public.haniho_add_recommendation(uuid, text), public.haniho_list_recommendations()
  to anon, authenticated;

commit;
