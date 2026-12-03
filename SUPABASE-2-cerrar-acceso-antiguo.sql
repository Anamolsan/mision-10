-- =========================================================
--  MISIÓN 10 · CERRAR EL ACCESO SIN CUENTA  (paso 2 de 2)
--  Pegar SOLO el día que se publique la versión con grupos,
--  DESPUÉS de haber creado tu grupo en el juego.
--  Antes de pulsar RUN, cambia ABC123 por el código de tu grupo
--  (lo ves en el juego: Zona de familias → Invitar).
-- =========================================================

-- 1) La materia que ya se había enviado pasa a tu grupo
update materia set grupo_id = (select id from grupos where codigo = 'ABC123') where grupo_id is null;

-- 2) Sin cuenta ya no se puede leer ni escribir nada
revoke all on jugadores from anon;
revoke all on materia from anon;
do $$ declare p record; begin
  for p in select policyname from pg_policies where schemaname = 'storage' and tablename = 'objects' and 'anon' = any(roles) loop
    execute format('drop policy %I on storage.objects', p.policyname);
  end loop;
end $$;
drop function if exists borrar_jugador(text, text);

-- (La tabla antigua "jugadores" se queda como copia de seguridad. Se puede borrar más adelante.)
