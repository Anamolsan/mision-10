-- =========================================================
--  MISIÓN 10 · PLANES, SEGURIDAD Y TEMAS SIN FOTOS  (paso 4: después del 3)
--  Se puede ejecutar varias veces sin romper nada.
--  · Planes en una tabla: precios y límites se cambian aquí, sin tocar el juego.
--  · Grupos: se pueden cerrar a familias nuevas; el código no se puede adivinar
--    a base de probar (10 intentos fallidos por hora).
--  · Materia: con fotos o solo escribiendo lo que están dando.
--  · Papelera de niños borrados (30 días) y borrar la propia cuenta (RGPD).
-- =========================================================

-- ---------- planes ----------
create table if not exists planes (
  id text primary key,
  nombre text not null,
  descripcion text,
  precio text,                       -- texto que se enseña ("3,99 € al mes")
  temas_mes int not null,            -- temas nuevos (o partes) que puede crear el grupo cada 30 días
  envios_dia int not null,           -- envíos al día (protege de abusos)
  enlace_pago text,                  -- enlace de la tienda; {grupo} se cambia por el id del grupo
  orden int not null default 0,
  visible boolean not null default true
);
insert into planes (id, nombre, descripcion, precio, temas_mes, envios_dia, orden, visible) values
  ('gratis',    'Gratis',          'Todos los juegos y retos, los temas ya preparados y 2 temas propios al mes.', 'Gratis', 2, 2, 0, true),
  ('prueba',    'Prueba',          'Todo incluido durante la prueba.', null, 15, 5, 1, false),
  ('familia',   'Grupo pequeño',   'Hasta 15 temas propios al mes, con fotos o escribiendo lo que están dando.', null, 15, 5, 2, true),
  ('clase',     'Clase o AMPA',    'Hasta 50 temas propios al mes para toda la clase.', null, 50, 10, 3, true),
  ('fundadora', 'Grupo fundador',  'El primer grupo de Misión 10.', null, 50, 10, 9, false)
on conflict (id) do nothing;
alter table planes enable row level security;
drop policy if exists "ver planes" on planes;
create policy "ver planes" on planes for select to anon, authenticated using (true);
revoke all on planes from anon, authenticated;
grant select on planes to anon, authenticated;

alter table grupos alter column prueba_hasta set default (current_date + 30);    -- un mes de prueba gratis
alter table grupos add column if not exists plan_hasta date;                     -- hasta cuándo está pagado
alter table grupos add column if not exists abierto boolean not null default true; -- admite familias nuevas
alter table grupos add column if not exists protegido boolean not null default false; -- no se puede borrar nunca

-- plan que tiene de verdad un grupo hoy (si la prueba o el pago caducan, pasa a gratis)
create or replace function plan_efectivo(g uuid) returns text
language sql stable security definer set search_path = public as $$
  select case
    when gr.plan = 'fundadora' then 'fundadora'
    when gr.plan = 'prueba' then case when gr.prueba_hasta >= current_date then 'prueba' else 'gratis' end
    when gr.plan = 'gratis' then 'gratis'
    when gr.plan_hasta is null or gr.plan_hasta >= current_date then gr.plan
    else 'gratis' end
  from grupos gr where gr.id = g;
$$;

-- lo que el grupo lleva gastado y lo que le queda (para enseñarlo en la Zona de familias)
create or replace function mi_plan(g uuid) returns json
language plpgsql stable security definer set search_path = public as $$
declare p planes; usados int; hoy int; gr grupos; begin
  if not es_miembro(g) then raise exception 'No eres de este grupo'; end if;
  select * into gr from grupos where id = g;
  select * into p from planes where id = plan_efectivo(g);
  select count(*) into usados from materia where grupo_id = g and creado > now() - interval '30 days' and estado not in ('rechazado','error');
  select count(*) into hoy from materia where grupo_id = g and creado > now() - interval '1 day';
  return json_build_object('plan', p.id, 'nombre', p.nombre, 'temas_mes', p.temas_mes, 'envios_dia', p.envios_dia,
    'usados', usados, 'hoy', hoy, 'prueba_hasta', gr.prueba_hasta, 'plan_hasta', gr.plan_hasta, 'contratado', gr.plan);
end; $$;
revoke all on function mi_plan(uuid) from public, anon;
grant execute on function mi_plan(uuid) to authenticated;

-- ---------- grupos: cerrar, y no adivinar códigos ----------
create table if not exists intentos_codigo (usuario uuid not null, creado timestamptz not null default now());
create index if not exists intentos_codigo_u on intentos_codigo(usuario, creado);
alter table intentos_codigo enable row level security;  -- nadie lo lee desde el juego
revoke all on intentos_codigo from anon, authenticated;

drop function if exists unirse_grupo(text, text);
create or replace function unirse_grupo(codigo text, mi_nombre text)
returns json language plpgsql security definer set search_path = public as $$
declare g grupos; fallos int; begin
  if auth.uid() is null then raise exception 'Hay que entrar con una cuenta'; end if;
  select count(*) into fallos from intentos_codigo where usuario = auth.uid() and creado > now() - interval '1 hour';
  if fallos >= 10 then return json_build_object('error', 'Demasiados intentos. Espera una hora y comprueba el código con quien te lo pasó.'); end if;
  select * into g from grupos where grupos.codigo = upper(trim(unirse_grupo.codigo));
  if g.id is null then
    insert into intentos_codigo(usuario) values (auth.uid());
    return json_build_object('error', 'No hay ningún grupo con ese código. Revísalo.');
  end if;
  if not g.abierto and not exists(select 1 from miembros where grupo_id = g.id and usuario_id = auth.uid()) then
    return json_build_object('error', 'Este grupo está cerrado a familias nuevas. Pide a quien lo administra que lo abra un momento.');
  end if;
  insert into miembros(grupo_id, usuario_id, rol, nombre) values (g.id, auth.uid(), 'familia', nullif(trim(mi_nombre),''))
    on conflict (grupo_id, usuario_id) do nothing;
  return row_to_json(g);
end; $$;
revoke all on function unirse_grupo(text,text) from public, anon;
grant execute on function unirse_grupo(text,text) to authenticated;

-- la administradora puede abrir o cerrar el grupo (no el plan, ni la prueba, ni "protegido")
grant update (nombre, curso, temas_catalogo, abierto) on grupos to authenticated;

-- ningún grupo protegido se puede borrar (ni siquiera desde el panel por error)
create or replace function no_borrar_protegido() returns trigger language plpgsql as $$
begin
  if old.protegido then raise exception 'Este grupo está protegido y no se puede borrar'; end if;
  return old;
end; $$;
drop trigger if exists no_borrar_protegido on grupos;
create trigger no_borrar_protegido before delete on grupos for each row execute function no_borrar_protegido();

-- ---------- papelera de niños (por si se borra alguno sin querer) ----------
create table if not exists ninos_borrados (like ninos, borrado timestamptz not null default now(), borrado_por uuid);
alter table ninos_borrados enable row level security;
revoke all on ninos_borrados from anon, authenticated;
create or replace function guarda_nino_borrado() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into ninos_borrados select old.*, now(), auth.uid();
  delete from ninos_borrados where borrado < now() - interval '30 days';
  return old;
end; $$;
drop trigger if exists guarda_nino_borrado on ninos;
create trigger guarda_nino_borrado before delete on ninos for each row execute function guarda_nino_borrado();

-- ---------- materia: con fotos o solo con texto ----------
alter table materia add column if not exists origen text not null default 'fotos';  -- 'fotos' o 'texto'
alter table materia add column if not exists curso text;                             -- curso de este tema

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
    if length(trim(coalesce(new.notas,''))) < 15 then raise exception 'Cuenta un poco más lo que están estudiando (al menos una frase)'; end if;
  end if;
  if length(coalesce(new.tema,'')) > 80 or length(coalesce(new.notas,'')) > 2000 or length(coalesce(new.editorial,'')) > 60 or length(coalesce(new.curso,'')) > 30 then raise exception 'Texto demasiado largo'; end if;
  if new.destino not in ('nuevo','parte') then raise exception 'Destino no válido'; end if;
  if new.destino = 'parte' and not exists(select 1 from temas where id = new.tema_destino and grupo_id = new.grupo_id) then raise exception 'Ese tema no es de este grupo'; end if;
  select * into p from planes where id = plan_efectivo(new.grupo_id);
  select count(*) into hoy from materia where grupo_id = new.grupo_id and creado > now() - interval '1 day';
  select count(*) into mes from materia where grupo_id = new.grupo_id and creado > now() - interval '30 days' and estado not in ('rechazado','error');
  if mes >= p.temas_mes then raise exception 'LIMITE_PLAN: el plan % permite % temas cada 30 días y ya los habéis usado.', p.nombre, p.temas_mes; end if;
  if hoy >= p.envios_dia then raise exception 'Hoy ya se han enviado % temas en este grupo. Mañana podréis enviar más.', hoy; end if;
  new.estado := 'pendiente'; new.motivo := null; new.tema_id := null; new.inicio := null; new.usuario_id := auth.uid();
  return new;
end; $$;

-- ---------- borrar mi cuenta (derecho de supresión, RGPD) ----------
create or replace function borrar_mi_cuenta() returns void
language plpgsql security definer set search_path = public, auth as $$
declare u uuid := auth.uid(); r record; begin
  if u is null then raise exception 'Hay que entrar con una cuenta'; end if;
  for r in select grupo_id from miembros where usuario_id = u and rol = 'admin' loop
    -- si era la única administradora, pasa el grupo a la familia más antigua
    if not exists(select 1 from miembros where grupo_id = r.grupo_id and rol = 'admin' and usuario_id <> u) then
      update miembros set rol = 'admin' where (grupo_id, usuario_id) = (
        select grupo_id, usuario_id from miembros where grupo_id = r.grupo_id and usuario_id <> u order by creado limit 1);
    end if;
  end loop;
  delete from ninos where familia = u;
  delete from miembros where usuario_id = u;
  update materia set usuario_id = null, mama = null where usuario_id = u;
  -- grupos que se quedan sin nadie (y no están protegidos)
  delete from grupos g where creado_por = u and not g.protegido and not exists(select 1 from miembros m where m.grupo_id = g.id);
  update grupos set creado_por = null where creado_por = u;
  delete from auth.users where id = u;
end; $$;
revoke all on function borrar_mi_cuenta() from public, anon;
grant execute on function borrar_mi_cuenta() to authenticated;
