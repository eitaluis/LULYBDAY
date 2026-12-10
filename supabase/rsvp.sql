begin;
create table if not exists public.lully_guests (
  normalized_name text primary key,
  full_name text not null,
  display_name text not null,
  confirmed_at timestamptz not null default now()
);
alter table public.lully_guests enable row level security;
revoke all on table public.lully_guests from anon, authenticated;
create or replace function public.lully_confirm_guest(guest_name text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  n text := regexp_replace(trim(guest_name), '[[:space:]]+', ' ', 'g');
  parts text[];
begin
  if n is null or char_length(n) not between 3 and 100 or n !~ '^[[:alpha:]][[:alpha:] .''-]*[[:alpha:]]$' or position(' ' in n)=0 then
    raise exception 'Nome inválido';
  end if;
  parts := string_to_array(n,' ');
  insert into public.lully_guests(normalized_name,full_name,display_name)
  values(lower(n),n,parts[1] || ' ' || upper(left(parts[array_length(parts,1)],1)) || '.')
  on conflict(normalized_name) do nothing;
  return true;
end;
$$;
create or replace function public.lully_list_guests()
returns table(display_name text) language sql stable security definer set search_path = '' as $$
select g.display_name from public.lully_guests g order by g.confirmed_at;
$$;
revoke all on function public.lully_confirm_guest(text) from public;
revoke all on function public.lully_list_guests() from public;
grant execute on function public.lully_confirm_guest(text) to anon, authenticated;
grant execute on function public.lully_list_guests() to anon, authenticated;
commit;
