-- =========================================================
--  MISIÓN 10 · MATERIA AUTOMÁTICA  (paso 3: pegar el día del cambio, DESPUÉS del paso 2)
--  Supabase → SQL Editor → New query → pegar TODO → RUN (solo una vez)
--  Reglas que pone la propia base de datos (nadie se las puede saltar):
--   · cada grupo: como mucho 5 envíos al día y 40 al mes
--   · cada envío: de 1 a 12 fotos, textos cortos
--   · fotos: solo imágenes JPG de 3 MB como mucho, en la carpeta del grupo
-- =========================================================

-- estados nuevos: pendiente, procesando, listo, rechazado, error
alter table materia drop constraint if exists materia_estado_check;

-- más datos en cada envío de materia
alter table materia add column if not exists editorial text;
alter table materia add column if not exists destino text default 'nuevo';   -- 'nuevo' o 'parte'
alter table materia add column if not exists tema_destino uuid;              -- tema al que se añaden partes
alter table materia add column if not exists motivo text;                    -- por qué se rechazó
alter table materia add column if not exists tema_id uuid;                   -- tema creado
alter table materia add column if not exists inicio timestamptz;             -- cuándo empezó a prepararse
alter table materia add column if not exists usuario_id uuid default auth.uid();

-- datos del tema para el futuro catálogo compartido (mismo libro → mismo tema)
alter table temas add column if not exists asignatura text;
alter table temas add column if not exists curso text;
alter table temas add column if not exists editorial text;
alter table temas alter column materia_id type text using materia_id::text;

-- límites de cada envío
create or replace function revisa_materia() returns trigger
language plpgsql security definer set search_path = public as $$
declare hoy int; mes int; begin
  if new.grupo_id is null then raise exception 'Falta el grupo'; end if;
  if coalesce(array_length(new.fotos, 1), 0) < 1 then raise exception 'Hay que subir al menos una foto'; end if;
  if array_length(new.fotos, 1) > 12 then raise exception 'Como mucho 12 fotos por envío'; end if;
  if exists(select 1 from unnest(new.fotos) f where f not like new.grupo_id::text || '/%') then raise exception 'Fotos fuera de la carpeta del grupo'; end if;
  if length(coalesce(new.tema,'')) > 80 or length(coalesce(new.notas,'')) > 2000 or length(coalesce(new.editorial,'')) > 60 then raise exception 'Texto demasiado largo'; end if;
  if new.destino not in ('nuevo','parte') then raise exception 'Destino no válido'; end if;
  if new.destino = 'parte' and not exists(select 1 from temas where id = new.tema_destino and grupo_id = new.grupo_id) then raise exception 'Ese tema no es de este grupo'; end if;
  select count(*) into hoy from materia where grupo_id = new.grupo_id and creado > now() - interval '1 day';
  select count(*) into mes from materia where grupo_id = new.grupo_id and creado > now() - interval '30 days';
  if hoy >= 5 then raise exception 'Límite de 5 envíos al día por grupo. Mañana podréis enviar más.'; end if;
  if mes >= 40 then raise exception 'Límite de 40 envíos al mes por grupo.'; end if;
  new.estado := 'pendiente'; new.motivo := null; new.tema_id := null; new.inicio := null; new.usuario_id := auth.uid();
  return new;
end; $$;
drop trigger if exists revisa_materia on materia;
create trigger revisa_materia before insert on materia for each row execute function revisa_materia();

-- el bucket de fotos solo acepta JPG de hasta 3 MB
update storage.buckets set file_size_limit = 3145728, allowed_mime_types = array['image/jpeg'] where id = 'materia';

-- las familias pueden pedir "reintentar" un envío que falló (solo cambia el estado a pendiente)
create or replace function reintentar_materia(m text) returns void
language plpgsql security definer set search_path = public as $$
begin
  update materia set estado = 'pendiente', motivo = null
   where id::text = m and es_miembro(grupo_id)
     and (estado = 'error' or (estado = 'procesando' and inicio < now() - interval '10 minutes'));
end; $$;
revoke all on function reintentar_materia(text) from public, anon;
grant execute on function reintentar_materia(text) to authenticated;
