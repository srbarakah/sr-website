-- Lagu pilihan pengantin. Jalankan sekali dalam Supabase > SQL Editor, selepas pangkalan-data.sql.
-- Hanya kod video YouTube (11 aksara) disimpan, dan hanya pemegang kunci pengantin boleh menukarnya.
alter table public.kad add column if not exists lagu text not null default '' check (lagu = '' or lagu ~ '^[A-Za-z0-9_-]{11}$');
create or replace function public.kad_lagu(p_kod text) returns text language sql stable security definer set search_path = '' as $$
  select c.lagu from public.kad c where c.kod = p_kod and c.tamat >= current_date $$;
create or replace function public.kad_tukar_lagu(p_kunci text, p_lagu text) returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.kad set lagu = coalesce(p_lagu, '') where kunci = p_kunci and length(p_kunci) = 64;
  if not found then raise exception 'KUNCI'; end if;
end $$;
revoke execute on function public.kad_lagu(text), public.kad_tukar_lagu(text, text) from public, anon, authenticated;
grant execute on function public.kad_lagu(text), public.kad_tukar_lagu(text, text) to anon, authenticated;
