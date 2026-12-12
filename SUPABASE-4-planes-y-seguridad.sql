-- =========================================================
--  MISIÓN 10 · SUSCRIPCIONES, SEGURIDAD Y TEMAS SIN FOTOS  (paso 4: después del 3)
--  Se puede ejecutar varias veces sin romper nada.
--  · Paga CADA FAMILIA: 1 mes de prueba desde que crea la cuenta; después, suscripción.
--    Las familias de un grupo fundador no pagan nunca.
--  · Planes en una tabla: precios y límites se cambian aquí, sin tocar el juego.
--  · Grupos: se pueden cerrar a familias nuevas; el código no se puede adivinar
--    a base de probar (10 intentos fallidos por hora).
--  · Materia: con fotos o solo escribiendo lo que están dando.
--  · Papelera de niños borrados (30 días) y borrar la propia cuenta (RGPD).
-- =========================================================

-- ---------- planes (por familia) ----------
create table if not exists planes (
  id text primary key,
  nombre text not null,
  descripcion text,
  precio text,                       -- texto que se enseña ("3,99 € al mes")
  temas_mes int not null,            -- temas nuevos (o partes) que puede crear la familia cada 30 días
  envios_dia int not null default 3, -- envíos al día de la familia (protege de abusos)
  enlace_pago text,                  -- enlace de la tienda; {usuario} y {email} se cambian por los de la familia
  orden int not null default 0,
  visible boolean not null default true
);
insert into planes (id, nombre, descripcion, precio, temas_mes, envios_dia, orden, visible) values
  ('prueba',    'Prueba gratis',   'Todo incluido durante el primer mes.', 'Gratis 1 mes', 4, 3, 0, false),
  ('mensual',   'Mensual',         'Todos los juegos, retos y temas del grupo, y hasta 4 temas nuevos al mes creados con vuestras fotos o descripciones.', '3,99 € al mes', 4, 3, 1, true),
  ('anual',     'Anual',           'Lo mismo que el mensual, pagando una vez al año (sale a menos de 3 € al mes).', '34,99 € al año', 4, 3, 2, true),
  ('fundadora', 'Familia fundadora', 'De los primeros grupos de Misión 10: gratis para siempre.', 'Gratis', 10, 5, 9, false),
  ('caducada',  'Sin suscripción', 'La prueba o la suscripción han terminado.', null, 0, 0, 10, false)
on conflict (id) do nothing;
alter table planes enable row level security;
drop policy if exists "ver planes" on planes;
create policy "ver planes" on planes for select to anon, authenticated using (true);
revoke all on planes from anon, authenticated;
grant select on planes to anon, authenticated;

-- la suscripción de cada familia
create table if not exists cuentas (
  usuario_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'prueba',            -- 'prueba', 'mensual', 'anual', 'fundadora'
  prueba_hasta date not null default (current_date + 30),
  plan_hasta date,                                 -- hasta cuándo está pagado (lo pone la tienda)
  id_cliente text,                                 -- id del cliente en la tienda de pagos
  creado timestamptz not null default now()
);
alter table cuentas enable row level security;
drop policy if exists "ver mi cuenta" on cuentas;
create policy "ver mi cuenta" on cuentas for select to authenticated using (usuario_id = auth.uid());
revoke all on cuentas from anon, authenticated;
grant select on cuentas to authenticated;   -- nadie puede cambiarse el plan a sí mismo
insert into cuentas(usuario_id, prueba_hasta) select id, greatest(created_at::date, current_date) + 30 from auth.users on conflict do nothing;

alter table grupos add column if not exists abierto boolean not null default true;    -- admite familias nuevas
alter table grupos add column if not exists protegido boolean not null default false; -- no se puede borrar nunca
alter table grupos add column if not exists fundador boolean not null default false;  -- sus familias no pagan

-- plan que tiene de verdad una familia hoy
create or replace function plan_efectivo(u uuid) returns text
language plpgsql stable security definer set search_path = public as $$
declare c cuentas; begin
  if exists(select 1 from miembros m join grupos g on g.id = m.grupo_id where m.usuario_id = u and g.fundador) then return 'fundadora'; end if;
  select * into c from cuentas where usuario_id = u;
  if c.usuario_id is null then   -- aún sin fila: el mes cuenta desde que se creó la cuenta
    return case when (select coalesce(created_at, now())::date + 30 from auth.users where id = u) >= current_date then 'prueba' else 'caducada' end;
  end if;
  if c.plan = 'fundadora' then return 'fundadora'; end if;
  if c.plan in ('mensual','anual') and (c.plan_hasta is null or c.plan_hasta >= current_date) then return c.plan; end if;
  if c.prueba_hasta >= current_date then return 'prueba'; end if;
  return 'caducada';
end; $$;
create or replace function acceso_activo() returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and plan_efectivo(auth.uid()) <> 'caducada';
$$;

-- lo que ve la familia: su plan, cuánto le queda y lo que lleva gastado
create or replace function mi_acceso() returns json
language plpgsql security definer set search_path = public as $$
declare c cuentas; p planes; usados int; ef text; begin
  if auth.uid() is null then raise exception 'Hay que entrar con una cuenta'; end if;
  insert into cuentas(usuario_id, prueba_hasta) select id, coalesce(created_at, now())::date + 30 from auth.users where id = auth.uid() on conflict do nothing;
  select * into c from cuentas where usuario_id = auth.uid();
  ef := plan_efectivo(auth.uid());
  select * into p from planes where id = ef;
  select count(*) into usados from materia where usuario_id = auth.uid() and creado > now() - interval '30 days' and estado not in ('rechazado','error');
  return json_build_object('activo', ef <> 'caducada', 'plan', ef, 'nombre', p.nombre, 'temas_mes', p.temas_mes, 'usados', usados,
    'prueba_hasta', c.prueba_hasta, 'plan_hasta', c.plan_hasta, 'hoy', current_date);
end; $$;
revoke all on function mi_acceso() from public, anon;
grant execute on function mi_acceso() to authenticated;
revoke all on function plan_efectivo(uuid) from public, anon, authenticated;

-- sin suscripción no se ven los temas creados ni se guarda el progreso (los puntos no se borran)
drop policy if exists "ver temas" on temas;
create policy "ver temas" on temas for select to authenticated using (es_miembro(grupo_id) and acceso_activo() and (estado = 'publicado' or es_admin(grupo_id)));
drop policy if exists "crear mis ninos" on ninos;
create policy "crear mis ninos" on ninos for insert to authenticated with check (familia = auth.uid() and es_miembro(grupo_id) and acceso_activo());
drop policy if exists "guardar mis ninos" on ninos;
create policy "guardar mis ninos" on ninos for update to authenticated using (familia = auth.uid()) with check (familia = auth.uid() and es_miembro(grupo_id) and acceso_activo());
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
