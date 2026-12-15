-- =====================================================================
--  Misión 10 · 6) Invitar a otra clase = 1 mes gratis
--  · Cada familia tiene su propio enlace de invitación (?inv=CODIGO).
--  · Quien entra por ese enlace y crea una cuenta queda apuntada como «invitada».
--  · Cuando la familia invitada crea un grupo NUEVO (otra clase, en el que no esté
--    quien la invitó) y ese grupo llega a 3 familias, quien invitó gana 30 días gratis.
--  · Como mucho 12 meses de regalo por familia. Se puede pegar varias veces sin romper nada.
-- =====================================================================

alter table cuentas add column if not exists codigo_inv text unique;      -- su código para invitar
alter table cuentas add column if not exists regalo_dias int not null default 0;  -- días ganados invitando

create table if not exists invitaciones (
  invitado uuid primary key references auth.users(id) on delete cascade,  -- cada cuenta solo puede venir de una invitación
  invitador uuid not null references auth.users(id) on delete cascade,
  grupo_id uuid references grupos(id) on delete set null,                  -- el grupo nuevo que dio el premio
  premiado timestamptz,
  creado timestamptz not null default now()
);
create index if not exists invitaciones_invitador on invitaciones(invitador);
alter table invitaciones enable row level security;   -- solo se usa a través de las funciones de abajo
revoke all on invitaciones from anon, authenticated;

create or replace function nuevo_codigo_inv() returns text
language plpgsql as $$
declare letras text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text; begin
  loop
    c := '';
    for i in 1..6 loop c := c || substr(letras, 1 + floor(random()*length(letras))::int, 1); end loop;
    exit when not exists(select 1 from cuentas where codigo_inv = c);
  end loop;
  return c;
end; $$;

-- lo que ve la familia: su enlace y cuánto ha ganado
create or replace function mi_invitacion() returns json
language plpgsql security definer set search_path = public as $$
declare c cuentas; invitadas int; premios int; begin
  if auth.uid() is null then raise exception 'Hay que entrar con una cuenta'; end if;
  insert into cuentas(usuario_id, prueba_hasta) select id, coalesce(created_at, now())::date + 30 from auth.users where id = auth.uid() on conflict do nothing;
  update cuentas set codigo_inv = nuevo_codigo_inv() where usuario_id = auth.uid() and codigo_inv is null;
  select * into c from cuentas where usuario_id = auth.uid();
  select count(*), count(premiado) into invitadas, premios from invitaciones where invitador = auth.uid();
  return json_build_object('codigo', c.codigo_inv, 'invitadas', invitadas, 'premios', premios, 'regalo_dias', c.regalo_dias);
end; $$;

-- al crear la cuenta desde un enlace de invitación
create or replace function apuntar_invitacion(codigo text) returns json
language plpgsql security definer set search_path = public as $$
declare yo auth.users; quien uuid; begin
  if auth.uid() is null then raise exception 'Hay que entrar con una cuenta'; end if;
  select * into yo from auth.users where id = auth.uid();
  if yo.created_at < now() - interval '14 days' then return json_build_object('ok', false, 'motivo', 'cuenta antigua'); end if;
  select usuario_id into quien from cuentas where codigo_inv = upper(trim(codigo));
  if quien is null or quien = auth.uid() then return json_build_object('ok', false, 'motivo', 'código no válido'); end if;
  insert into invitaciones(invitado, invitador) values (auth.uid(), quien) on conflict do nothing;
  return json_build_object('ok', true);
end; $$;

-- cada vez que entra una familia en un grupo: ¿ya hay 3 familias en la clase invitada?
create or replace function premiar_invitacion() returns trigger
language plpgsql security definer set search_path = public as $$
declare inv invitaciones; familias int; begin
  select count(*) into familias from miembros where grupo_id = new.grupo_id;
  if familias < 3 then return new; end if;
  for inv in select i.* from invitaciones i join miembros m on m.usuario_id = i.invitado and m.grupo_id = new.grupo_id and m.rol = 'admin'
             where i.premiado is null loop
    -- tiene que ser OTRA clase: quien invitó no puede estar en ese grupo
    continue when exists(select 1 from miembros where grupo_id = new.grupo_id and usuario_id = inv.invitador);
    update invitaciones set premiado = now(), grupo_id = new.grupo_id where invitado = inv.invitado;
    insert into cuentas(usuario_id, prueba_hasta) select id, coalesce(created_at, now())::date + 30 from auth.users where id = inv.invitador on conflict do nothing;
    update cuentas set
      prueba_hasta = case when regalo_dias < 360 then greatest(prueba_hasta, current_date) + 30 else prueba_hasta end,
      regalo_dias  = least(regalo_dias + 30, 360)
    where usuario_id = inv.invitador;
  end loop;
  return new;
end; $$;
drop trigger if exists premiar_invitacion on miembros;
create trigger premiar_invitacion after insert on miembros for each row execute function premiar_invitacion();

revoke all on function mi_invitacion(), apuntar_invitacion(text), premiar_invitacion(), nuevo_codigo_inv() from public, anon;
grant execute on function mi_invitacion(), apuntar_invitacion(text) to authenticated;
