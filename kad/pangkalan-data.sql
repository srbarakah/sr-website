-- Kad jemputan: jalankan sekali dalam Supabase > SQL Editor, dalam projek yang sama dengan pengurusan tempahan.
-- Tetamu hanya boleh menjawab dan membaca ucapan. Senarai penuh hanya dibuka dengan kunci pengantin.
create table public.kad (
  id uuid primary key default gen_random_uuid(),
  kod text not null unique check (kod ~ '^[a-z0-9-]{3,60}$'),
  kunci text not null unique default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''),
  nama text not null, tamat date not null, dibuat timestamptz not null default now());
create table public.kad_jawapan (
  id uuid primary key default gen_random_uuid(), kad uuid not null references public.kad(id) on delete cascade,
  n text not null, hadir boolean not null, d int not null default 0, k int not null default 0, s int not null default 0,
  u text not null default '', sorok boolean not null default false, t timestamptz not null default now());
create table public.kad_jemputan (
  id uuid primary key default gen_random_uuid(), kad uuid not null references public.kad(id) on delete cascade,
  n text not null, t timestamptz not null default now());
create index on public.kad_jawapan (kad, t);
create unique index on public.kad_jemputan (kad, lower(n));
alter table public.kad enable row level security;
alter table public.kad_jawapan enable row level security;
alter table public.kad_jemputan enable row level security;
revoke all on public.kad, public.kad_jawapan, public.kad_jemputan from anon, authenticated;

-- Buka kad baru. Pulangkan kunci untuk halaman pengantin.
create function public.kad_baru(p_kod text, p_nama text, p_majlis date) returns text language plpgsql security definer set search_path = '' as $$
declare r text;
begin
  if auth.uid() is not null and not public.ialah_pemilik() then raise exception 'TAK_DIBENARKAN'; end if;
  insert into public.kad (kod, nama, tamat) values (p_kod, p_nama, (p_majlis + interval '3 months')::date) returning kunci into r;
  return r;
end $$;

-- Tetamu menjawab, atau menukar jawapan sendiri dengan id yang disimpan dalam telefonnya.
create function public.kad_jawab(p_kod text, p jsonb) returns uuid language plpgsql security definer set search_path = '' as $$
declare c uuid; r uuid; h boolean := coalesce((p->>'hadir')::boolean, false); nm text := left(trim(coalesce(p->>'n', '')), 60);
  dd int := greatest(1, least(15, coalesce((p->>'d')::int, 1))); kk int := greatest(0, least(15, coalesce((p->>'k')::int, 0)));
  ss int := greatest(0, least(9, coalesce((p->>'s')::int, 0))); uu text := left(trim(coalesce(p->>'u', '')), 200);
begin
  select id into c from public.kad where kod = p_kod and tamat >= current_date;
  if c is null then raise exception 'TIADA_KAD'; end if;
  if nm = '' then raise exception 'NAMA'; end if;
  if not h then dd := 0; kk := 0; end if;
  if coalesce(p->>'id', '') <> '' then
    update public.kad_jawapan set n = nm, hadir = h, d = dd, k = kk, s = ss, u = uu, t = now() where id = (p->>'id')::uuid and kad = c returning id into r;
    if r is not null then return r; end if;
  end if;
  perform pg_advisory_xact_lock(hashtext(c::text));
  if (select count(*) from public.kad_jawapan where kad = c) >= 2000
     or (select count(*) from public.kad_jawapan where kad = c and t > now() - interval '10 minutes') >= 200 then raise exception 'HAD'; end if;
  insert into public.kad_jawapan (kad, n, hadir, d, k, s, u) values (c, nm, h, dd, kk, ss, uu) returning id into r;
  return r;
end $$;

create function public.kad_ucapan(p_kod text) returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('n', x.n, 'u', x.u, 't', x.t) order by x.t desc), '[]') from (
    select j.n, j.u, j.t from public.kad_jawapan j join public.kad c on c.id = j.kad
    where c.kod = p_kod and c.tamat >= current_date and j.u <> '' and not j.sorok order by j.t desc limit 200) x $$;

-- Halaman pengantin
create function public.kad_senarai(p_kunci text) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('nama', c.nama, 'kod', c.kod,
    'jawab', coalesce((select jsonb_agg(jsonb_build_object('id', j.id, 'n', j.n, 'hadir', j.hadir, 'd', j.d, 'k', j.k, 's', j.s, 'u', j.u, 'x', j.sorok, 't', j.t) order by j.t desc) from public.kad_jawapan j where j.kad = c.id), '[]'),
    'jemput', coalesce((select jsonb_agg(jsonb_build_object('id', g.id, 'n', g.n) order by g.t desc, g.n) from public.kad_jemputan g where g.kad = c.id), '[]'))
  from public.kad c where c.kunci = p_kunci and length(p_kunci) = 64 $$;
create function public.kad_sorok(p_kunci text, p_id uuid, p_sorok boolean) returns void language sql security definer set search_path = '' as $$
  update public.kad_jawapan j set sorok = p_sorok from public.kad c where c.id = j.kad and c.kunci = p_kunci and j.id = p_id $$;
create function public.kad_jemput(p_kunci text, p_nama text[]) returns int language plpgsql security definer set search_path = '' as $$
declare c uuid; x int;
begin
  select id into c from public.kad where kunci = p_kunci;
  if c is null then raise exception 'KUNCI'; end if;
  if cardinality(p_nama) > 500 or (select count(*) from public.kad_jemputan where kad = c) + cardinality(p_nama) > 3000 then raise exception 'HAD'; end if;
  insert into public.kad_jemputan (kad, n) select c, left(trim(v), 60) from unnest(p_nama) v where trim(v) <> '' on conflict do nothing;
  get diagnostics x = row_count; return x;
end $$;
revoke execute on function public.kad_baru(text, text, date), public.kad_jawab(text, jsonb), public.kad_ucapan(text), public.kad_senarai(text), public.kad_sorok(text, uuid, boolean), public.kad_jemput(text, text[]) from public, anon, authenticated;
grant execute on function public.kad_jawab(text, jsonb), public.kad_ucapan(text), public.kad_senarai(text), public.kad_sorok(text, uuid, boolean), public.kad_jemput(text, text[]) to anon, authenticated;
grant execute on function public.kad_baru(text, text, date) to authenticated;

-- Selepas itu, untuk setiap pelanggan:
-- select public.kad_baru('aina-luqman', 'Aina dan Luqman', '2027-02-20');
