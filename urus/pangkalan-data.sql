-- Pengurusan tempahan website: jalankan sekali dalam Supabase > SQL Editor
create table public.pemilik (uid uuid primary key references auth.users(id) on delete cascade);
create table public.pesanan (id text primary key default gen_random_uuid()::text, no int not null default 0, data jsonb not null default '{}', dibuat timestamptz not null default now());
create function public.nombor_pesanan() returns trigger language plpgsql set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(7002);
  new.no := coalesce((select no from public.pesanan where id = new.id), (select coalesce(max(no), 100) + 1 from public.pesanan));
  return new;
end $$;
create trigger nombor before insert on public.pesanan for each row execute function public.nombor_pesanan();
create function public.ialah_pemilik() returns boolean language sql stable security definer set search_path = '' as $$ select exists (select 1 from public.pemilik where uid = auth.uid()) $$;
alter table public.pemilik enable row level security;
alter table public.pesanan enable row level security;
create policy pemilik_sahaja on public.pesanan for all to authenticated using ((select public.ialah_pemilik())) with check ((select public.ialah_pemilik()));
revoke all on public.pemilik, public.pesanan from anon, authenticated;
grant select, insert, update, delete on public.pesanan to authenticated;
-- Borang landing page: hanya boleh hantar, tak boleh baca
create function public.hantar_pesanan(p jsonb) returns int language plpgsql security definer set search_path = '' as $$
declare v jsonb; t text := regexp_replace(coalesce(p->>'tel', ''), '\D', '', 'g'); n int;
begin
  if length(t) not between 9 and 15 or length(trim(coalesce(p->>'nama', ''))) not between 1 and 80 or length(trim(coalesce(p->>'bisnes', ''))) not between 1 and 80 then raise exception 'MAKLUMAT'; end if;
  perform pg_advisory_xact_lock(7002);
  if (select count(*) from public.pesanan where dibuat > now() - interval '1 day' and regexp_replace(coalesce(data->>'tel', ''), '\D', '', 'g') = t) >= 3
     or (select count(*) from public.pesanan where dibuat > now() - interval '1 hour') >= 30 then raise exception 'HAD'; end if;
  select jsonb_object_agg(k, left(coalesce(p->>k, ''), 1500)) into v from unnest(array['nama','tel','bisnes','jenis','gaya','pakej','suka','perlu','idea']) k;
  insert into public.pesanan (data) values (v || jsonb_build_object('status', 'baru', 'mula', (now() at time zone 'Asia/Kuala_Lumpur')::date)) returning no into n;
  return n;
end $$;
revoke execute on function public.nombor_pesanan(), public.ialah_pemilik(), public.hantar_pesanan(jsonb) from public, anon, authenticated;
grant execute on function public.hantar_pesanan(jsonb) to anon, authenticated;
grant execute on function public.ialah_pemilik() to authenticated;
-- Selepas tambah akaun di Authentication > Users:
-- insert into public.pemilik (uid) select id from auth.users where email = 'EMEL-ANDA';
