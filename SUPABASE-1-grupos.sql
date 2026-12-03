-- =========================================================
--  MISIÓN 10 · GRUPOS, FAMILIAS Y NIÑOS  (paso 1 de 2)
--  Supabase → SQL Editor → New query → pegar TODO → RUN (solo una vez)
--  No cambia nada del juego actual: solo crea las tablas nuevas.
-- =========================================================

-- ---------- tablas ----------
create table if not exists grupos (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  curso text,
  codigo text unique not null,            -- código para invitar a otras familias
  creado_por uuid references auth.users(id) on delete set null,
  temas_catalogo text[] not null default '{}', -- temas ya hechos que usa el grupo
  plan text not null default 'prueba',    -- para cobrar más adelante
  prueba_hasta date default (current_date + 60),
  creado timestamptz not null default now()
);

create table if not exists miembros (
  grupo_id uuid references grupos(id) on delete cascade,
  usuario_id uuid references auth.users(id) on delete cascade,
  rol text not null default 'familia' check (rol in ('admin','familia')),
  nombre text,                            -- "Mamá de Álvaro"
  creado timestamptz not null default now(),
  primary key (grupo_id, usuario_id)
);

create table if not exists ninos (
  id text primary key,
  grupo_id uuid not null references grupos(id) on delete cascade,
  familia uuid not null references auth.users(id) on delete cascade,
  nombre text not null,
  puntos int default 0, estrellas int default 0, dias int default 0,
  color text, acc text, mascota text, personaje jsonb, temas jsonb, datos jsonb,
  actualizado timestamptz default now()
);
create index if not exists ninos_grupo on ninos(grupo_id);

create table if not exists temas (
  id uuid primary key default gen_random_uuid(),
  grupo_id uuid not null references grupos(id) on delete cascade,
  contenido jsonb not null,               -- el tema con el mismo formato que los archivos juego-temas
  estado text not null default 'borrador' check (estado in ('borrador','publicado')),
  materia_id bigint,
  creado timestamptz not null default now()
);
create index if not exists temas_grupo on temas(grupo_id);

alter table materia add column if not exists grupo_id uuid references grupos(id) on delete cascade;

-- ---------- ayudantes ----------
create or replace function es_miembro(g uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from miembros where grupo_id = g and usuario_id = auth.uid());
$$;
create or replace function es_admin(g uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from miembros where grupo_id = g and usuario_id = auth.uid() and rol = 'admin');
$$;

create or replace function nuevo_codigo() returns text
language plpgsql as $$
declare letras text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text; begin
  loop
    c := '';
    for i in 1..6 loop c := c || substr(letras, 1 + floor(random()*length(letras))::int, 1); end loop;
    exit when not exists(select 1 from grupos where codigo = c);
  end loop;
  return c;
end; $$;

-- crear un grupo (quien lo crea es administradora)
create or replace function crear_grupo(nombre text, curso text, mi_nombre text)
returns grupos language plpgsql security definer set search_path = public as $$
declare g grupos; begin
  if auth.uid() is null then raise exception 'Hay que entrar con una cuenta'; end if;
  insert into grupos(nombre, curso, codigo, creado_por)
    values (trim(crear_grupo.nombre), nullif(trim(crear_grupo.curso),''), nuevo_codigo(), auth.uid()) returning * into g;
  insert into miembros(grupo_id, usuario_id, rol, nombre) values (g.id, auth.uid(), 'admin', nullif(trim(mi_nombre),''));
  return g;
end; $$;

-- unirse a un grupo con su código
create or replace function unirse_grupo(codigo text, mi_nombre text)
returns grupos language plpgsql security definer set search_path = public as $$
declare g grupos; begin
  if auth.uid() is null then raise exception 'Hay que entrar con una cuenta'; end if;
  select * into g from grupos where grupos.codigo = upper(trim(unirse_grupo.codigo));
  if g.id is null then raise exception 'Código no encontrado'; end if;
  insert into miembros(grupo_id, usuario_id, rol, nombre) values (g.id, auth.uid(), 'familia', nullif(trim(mi_nombre),''))
    on conflict (grupo_id, usuario_id) do nothing;
  return g;
end; $$;

-- cambiar el código de invitación (si se ha compartido donde no debía)
create or replace function cambiar_codigo(g uuid) returns text
language plpgsql security definer set search_path = public as $$
declare c text; begin
  if not es_admin(g) then raise exception 'Solo la administradora del grupo'; end if;
  c := nuevo_codigo(); update grupos set codigo = c where id = g; return c;
end; $$;

revoke all on function crear_grupo(text,text,text), unirse_grupo(text,text), cambiar_codigo(uuid) from public, anon;
grant execute on function crear_grupo(text,text,text), unirse_grupo(text,text), cambiar_codigo(uuid) to authenticated;

-- ---------- permisos: cada grupo solo ve lo suyo ----------
alter table grupos enable row level security;
alter table miembros enable row level security;
alter table ninos enable row level security;
alter table temas enable row level security;
alter table materia enable row level security;

drop policy if exists "ver mi grupo" on grupos;
create policy "ver mi grupo" on grupos for select to authenticated using (es_miembro(id));
drop policy if exists "admin edita grupo" on grupos;
create policy "admin edita grupo" on grupos for update to authenticated using (es_admin(id)) with check (es_admin(id));

drop policy if exists "ver miembros" on miembros;
create policy "ver miembros" on miembros for select to authenticated using (es_miembro(grupo_id));
drop policy if exists "salir o echar" on miembros;
create policy "salir o echar" on miembros for delete to authenticated using (usuario_id = auth.uid() or es_admin(grupo_id));

drop policy if exists "ver ninos del grupo" on ninos;
create policy "ver ninos del grupo" on ninos for select to authenticated using (es_miembro(grupo_id));
drop policy if exists "crear mis ninos" on ninos;
create policy "crear mis ninos" on ninos for insert to authenticated with check (familia = auth.uid() and es_miembro(grupo_id));
drop policy if exists "guardar mis ninos" on ninos;
create policy "guardar mis ninos" on ninos for update to authenticated using (familia = auth.uid()) with check (familia = auth.uid() and es_miembro(grupo_id));
drop policy if exists "borrar ninos" on ninos;
create policy "borrar ninos" on ninos for delete to authenticated using (familia = auth.uid() or es_admin(grupo_id));

drop policy if exists "ver temas" on temas;
create policy "ver temas" on temas for select to authenticated using (es_miembro(grupo_id) and (estado = 'publicado' or es_admin(grupo_id)));
drop policy if exists "admin gestiona temas" on temas;
create policy "admin gestiona temas" on temas for update to authenticated using (es_admin(grupo_id)) with check (es_admin(grupo_id));
drop policy if exists "admin borra temas" on temas;
create policy "admin borra temas" on temas for delete to authenticated using (es_admin(grupo_id));

drop policy if exists "familias suben materia" on materia;
create policy "familias suben materia" on materia for insert to authenticated with check (es_miembro(grupo_id));
drop policy if exists "familias ven materia" on materia;
create policy "familias ven materia" on materia for select to authenticated using (es_miembro(grupo_id));

-- fotos: cada grupo en su carpeta (materia/<id del grupo>/...)
drop policy if exists "familias suben fotos" on storage.objects;
create policy "familias suben fotos" on storage.objects for insert to authenticated
  with check (bucket_id = 'materia' and exists(select 1 from public.miembros m where m.grupo_id::text = (storage.foldername(name))[1] and m.usuario_id = auth.uid()));
drop policy if exists "familias ven fotos" on storage.objects;
create policy "familias ven fotos" on storage.objects for select to authenticated
  using (bucket_id = 'materia' and exists(select 1 from public.miembros m where m.grupo_id::text = (storage.foldername(name))[1] and m.usuario_id = auth.uid()));

-- Supabase da todos los permisos por defecto: se quitan y se dan solo los necesarios
revoke all on grupos, miembros, ninos, temas from anon, authenticated;
grant select on grupos to authenticated;
grant update (nombre, curso, temas_catalogo) on grupos to authenticated; -- no el plan ni la prueba
grant select, delete on miembros to authenticated;
grant select, insert, update, delete on ninos to authenticated;
grant select, update, delete on temas to authenticated;
grant select, insert on materia to authenticated;
do $$ begin
  if exists(select 1 from pg_class where relname = 'materia_id_seq') then
    execute 'grant usage on sequence materia_id_seq to authenticated';
  end if;
end $$;
