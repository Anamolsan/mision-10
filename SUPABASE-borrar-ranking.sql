-- =========================================================
--  MISIÓN 10 · PERMITIR QUE ANA BORRE EL RANKING DESDE EL JUEGO
--  Supabase → SQL Editor → New query → pegar todo → RUN (solo una vez)
--  Solo funciona con la clave de administradora de Ana.
-- =========================================================
create or replace function borrar_jugador(clave text, jugador text default null)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare n integer;
begin
  if encode(sha256(convert_to(lower(trim(clave)), 'UTF8')), 'hex')
     <> 'c77b5adf59602736b5e1351e46fe88495be4ae51c1288638452229dd5a505780' then
    raise exception 'Clave incorrecta';
  end if;
  if jugador is null then
    delete from jugadores where true;
  else
    delete from jugadores where id = jugador;
  end if;
  get diagnostics n = row_count;
  return n;
end;
$$;

revoke all on function borrar_jugador(text, text) from public;
grant execute on function borrar_jugador(text, text) to anon;
