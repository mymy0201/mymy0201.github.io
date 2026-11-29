begin;

create or replace function public.haniho_vote_counts()
returns jsonb
language sql stable
security definer set search_path = ''
as $$
  select coalesce(jsonb_object_agg(choice, total), '{}'::jsonb)
  from (
    select choice, count(*) as total
    from haniho_poll.votes
    group by choice
  ) as counts;
$$;

revoke all on function public.haniho_vote_counts() from public, anon, authenticated;
grant execute on function public.haniho_vote_counts() to anon, authenticated;

commit;
