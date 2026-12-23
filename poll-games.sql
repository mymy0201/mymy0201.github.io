-- Per-game poll: up to 3 picks per browser, changeable at any time.
-- Run after poll.sql and poll-counts.sql. Safe to run again.
-- The old series votes in haniho_poll.votes are kept untouched.
begin;

-- Must match the checkbox values in vote.html (verify.cjs compares the two).
create table if not exists haniho_poll.games (
  id text primary key
);

insert into haniho_poll.games (id) values
  ('rance-ix'),
  ('rance-01'),
  ('rance-quest'),
  ('daiteikoku'),
  ('daibanchou'),
  ('daiakuji'),
  ('baldr-sky-zero-2'),
  ('baldr-sky-zero'),
  ('baldr-sky'),
  ('amayui-labyrinth-meister'),
  ('kamidori-alchemy-meister'),
  ('himegari-dungeon-meister'),
  ('ef-the-latter-tale'),
  ('tenshi-no-nichiyoubi'),
  ('yggdra-union'),
  ('riviera'),
  ('knights-in-the-nightmare'),
  ('path-of-wuxia'),
  ('tale-of-wuxia'),
  ('tale-of-wuxia-pre-sequel')
on conflict do nothing;

create table if not exists haniho_poll.game_votes (
  voter uuid not null,
  game text not null references haniho_poll.games (id),
  primary key (voter, game)
);

alter table haniho_poll.games enable row level security;
alter table haniho_poll.game_votes enable row level security;

-- Totals for everyone, plus the picks of the browser that asks.
create or replace function public.haniho_poll_state(voter uuid)
returns jsonb
language sql stable
security definer set search_path = ''
as $$
  select jsonb_build_object(
    'voters', (select count(distinct v.voter) from haniho_poll.game_votes v),
    'games', (
      select coalesce(jsonb_object_agg(t.game, t.total), '{}'::jsonb)
      from (select v.game, count(*) as total from haniho_poll.game_votes v group by v.game) t
    ),
    'picks', (
      select coalesce(jsonb_agg(v.game order by v.game), '[]'::jsonb)
      from haniho_poll.game_votes v where v.voter = $1
    )
  );
$$;

-- Replaces all earlier picks of this browser.
create or replace function public.haniho_save_picks(voter uuid, picks text[])
returns jsonb
language plpgsql
security definer set search_path = ''
as $$
begin
  if $1 is null or (cardinality($2) between 1 and 3) is not true then
    raise exception 'Choose between 1 and 3 games';
  end if;
  perform pg_advisory_xact_lock(hashtextextended($1::text, 0));
  delete from haniho_poll.game_votes v where v.voter = $1;
  insert into haniho_poll.game_votes
    select distinct $1, pick from unnest($2) as pick;
  return public.haniho_poll_state($1);
end;
$$;

-- Suggestions: hideable, no duplicates, at most 5 new ones per browser per day.
alter table haniho_poll.recommendations add column if not exists hidden boolean not null default false;
alter table haniho_poll.recommendations add column if not exists created_at timestamptz;
alter table haniho_poll.recommendations alter column created_at set default now();

-- Ignores upper/lower case and extra spaces when comparing titles.
create or replace function haniho_poll.title_key(title text)
returns text
language sql immutable
set search_path = ''
as $$
  select lower(btrim(regexp_replace($1, '\s+', ' ', 'g')));
$$;

-- Returns 'added', 'exists' or 'limit'.
create or replace function public.haniho_suggest_game(voter uuid, title text)
returns text
language plpgsql
security definer set search_path = ''
as $$
begin
  -- One at a time, so simultaneous requests cannot add duplicates.
  perform pg_advisory_xact_lock(hashtextextended('haniho-suggestions', 0));
  if exists (
    select 1 from haniho_poll.recommendations r
    where haniho_poll.title_key(r.title) = haniho_poll.title_key($2)
  ) then
    return 'exists';
  end if;
  if (
    select count(*) from haniho_poll.recommendations r
    where r.voter = $1 and r.created_at > now() - interval '1 day'
  ) >= 5 then
    return 'limit';
  end if;
  insert into haniho_poll.recommendations (voter, title)
    values ($1, btrim(regexp_replace($2, '\s+', ' ', 'g')));
  return 'added';
end;
$$;

-- The previous page still calls this one; send it through the same checks.
create or replace function public.haniho_add_recommendation(voter uuid, title text)
returns boolean
language sql
security definer set search_path = ''
as $$
  select public.haniho_suggest_game($1, $2) is not null;
$$;

-- Hiding one entry also hides its duplicates.
create or replace function public.haniho_list_recommendations()
returns jsonb
language sql stable
security definer set search_path = ''
as $$
  select coalesce(jsonb_agg(t.title order by t.newest desc), '[]'::jsonb)
  from (
    select (array_agg(r.title order by r.id))[1] as title, max(r.id) as newest
    from haniho_poll.recommendations r
    group by haniho_poll.title_key(r.title)
    having not bool_or(r.hidden)
  ) t;
$$;

revoke all on function public.haniho_poll_state(uuid),
  public.haniho_save_picks(uuid, text[]), public.haniho_suggest_game(uuid, text)
  from public, anon, authenticated;

grant execute on function public.haniho_poll_state(uuid),
  public.haniho_save_picks(uuid, text[]), public.haniho_suggest_game(uuid, text)
  to anon, authenticated;

-- Self-check: any failure cancels the whole script. Leaves no test data behind.
do $$
declare
  tester uuid := gen_random_uuid();
  sample text := 'self-check ' || gen_random_uuid();
  state jsonb;
begin
  perform public.haniho_save_picks(tester, array['rance-ix', 'rance-01', 'daiakuji']);
  state := public.haniho_save_picks(tester, array['yggdra-union']);
  assert state->'picks' = '["yggdra-union"]'::jsonb, 'changing picks';
  assert (state->'games'->>'yggdra-union')::int >= 1, 'counting picks';
  delete from haniho_poll.game_votes v where v.voter = tester;

  assert public.haniho_suggest_game(tester, sample) = 'added', 'adding a suggestion';
  assert public.haniho_suggest_game(tester, '  ' || upper(sample)) = 'exists', 'merging duplicates';
  assert public.haniho_list_recommendations() ? sample, 'listing suggestions';
  update haniho_poll.recommendations r set hidden = true where r.voter = tester;
  assert not public.haniho_list_recommendations() ? sample, 'hiding suggestions';
  delete from haniho_poll.recommendations r where r.voter = tester;
end;
$$;

commit;
