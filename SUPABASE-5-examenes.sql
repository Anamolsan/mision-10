-- =========================================================
--  MISIÓN 10 · EXÁMENES  (paso 5: después del 4)
--  · Los temas se pueden crear al principio de la evaluación, sin saber el examen.
--  · Cuando se sabe el examen: destino 'examen' → con fotos o texto de lo que entra,
--    se crea la parte de «Entrenamiento para el examen» en el tema que ya existe.
--  · O solo poner la fecha (sin gastar temas del plan).
--  Se puede ejecutar varias veces sin romper nada.
-- =========================================================

create or replace function revisa_materia() returns trigger
language plpgsql security definer set search_path = public as $$
declare hoy int; mes int; p planes; begin
  if new.grupo_id is null then raise exception 'Falta el grupo'; end if;
  if new.origen not in ('fotos','texto') then raise exception 'Origen no válido'; end if;
  if new.origen = 'fotos' then
    if coalesce(array_length(new.fotos, 1), 0) < 1 then raise exception 'Hay que subir al menos una foto'; end if;
    if array_length(new.fotos, 1) > 12 then raise exception 'Como mucho 12 fotos por envío'; end if;
    if exists(select 1 from unnest(new.fotos) f where f not like new.grupo_id::text || '/%') then raise exception 'Fotos fuera de la carpeta del grupo'; end if;
  else
    if coalesce(array_length(new.fotos, 1), 0) > 0 then raise exception 'Sin fotos en este modo'; end if;
    if length(trim(coalesce(new.notas,''))) < 15 then
      raise exception '%', case when new.destino = 'examen' then 'Cuenta un poco más lo que entra en el examen (al menos una frase)' else 'Cuenta un poco más lo que están estudiando (al menos una frase)' end;
    end if;
  end if;
  if length(coalesce(new.tema,'')) > 80 or length(coalesce(new.notas,'')) > 2000 or length(coalesce(new.editorial,'')) > 60 or length(coalesce(new.curso,'')) > 30 then raise exception 'Texto demasiado largo'; end if;
  if new.destino not in ('nuevo','parte','examen') then raise exception 'Destino no válido'; end if;
  if new.destino in ('parte','examen') and not exists(select 1 from temas where id = new.tema_destino and grupo_id = new.grupo_id) then raise exception 'Ese tema no es de este grupo'; end if;
  if new.destino = 'examen' and (new.fecha_examen is null or new.fecha_examen < current_date or new.fecha_examen > current_date + 365) then raise exception 'Pon la fecha del examen (de hoy en adelante)'; end if;
  select * into p from planes where id = plan_efectivo(auth.uid());
  if p.id = 'caducada' then raise exception 'LIMITE_PLAN: vuestro mes de prueba ha terminado. Suscribíos para seguir creando temas.'; end if;
  select count(*) into hoy from materia where usuario_id = auth.uid() and creado > now() - interval '1 day';
  select count(*) into mes from materia where usuario_id = auth.uid() and creado > now() - interval '30 days' and estado not in ('rechazado','error');
  if mes >= p.temas_mes then raise exception 'LIMITE_PLAN: vuestro plan permite % temas nuevos cada 30 días y ya los habéis usado. Mientras, seguid jugando con los temas del grupo.', p.temas_mes; end if;
  if hoy >= p.envios_dia then raise exception 'Hoy ya habéis enviado % temas. Mañana podréis enviar más.', hoy; end if;
  if (select count(*) from materia where grupo_id = new.grupo_id and creado > now() - interval '1 day') >= 15 then raise exception 'Hoy ya se han enviado muchos temas en este grupo. Mañana podréis enviar más.'; end if;
  new.estado := 'pendiente'; new.motivo := null; new.tema_id := null; new.inicio := null; new.usuario_id := auth.uid();
  return new;
end; $$;

-- poner (o cambiar) solo la fecha del examen de un tema del grupo: cualquier familia suscrita del grupo
create or replace function poner_fecha_examen(t uuid, f date) returns void
language plpgsql security definer set search_path = public as $$
declare g uuid;
  dias text[] := array['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
  meses text[] := array['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
begin
  select grupo_id into g from temas where id = t;
  if g is null or not es_miembro(g) then raise exception 'Ese tema no es de tu grupo'; end if;
  if not acceso_activo() then raise exception 'LIMITE_PLAN: vuestro mes de prueba ha terminado. Suscribíos para seguir.'; end if;
  if f is null then
    update temas set contenido = (contenido::jsonb - 'fecha' - 'examen')::jsonb where id = t;   -- quitar la fecha
    return;
  end if;
  if f < current_date or f > current_date + 365 then raise exception 'Pon una fecha de hoy en adelante'; end if;
  update temas set contenido = contenido::jsonb || jsonb_build_object('fecha', to_char(f, 'YYYY-MM-DD'),
    'examen', dias[extract(dow from f)::int + 1] || ', ' || extract(day from f)::int || ' de ' || meses[extract(month from f)::int])
  where id = t;
end; $$;
revoke all on function poner_fecha_examen(uuid, date) from public, anon;
grant execute on function poner_fecha_examen(uuid, date) to authenticated;
