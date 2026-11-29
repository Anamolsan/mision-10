-- =========================================================
--  MISIÓN 10 · EL MISMO JUGADOR EN VARIOS APARATOS
--  Supabase → SQL Editor → New query → pegar → RUN (solo una vez)
--  Añade una columna para guardar la partida completa de cada jugador.
-- =========================================================
alter table jugadores add column if not exists datos jsonb;
