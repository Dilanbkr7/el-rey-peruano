-- =====================================================================
-- El Rey Peruano · INSTALACIÓN COMPLETA (una sola vez)
-- ANTES: crea el usuario del dueño en Authentication → Users → Add user → Create new user
--        (correo elrey@peruano.com, su contraseña, y marca "Auto Confirm User").
-- DESPUÉS: SQL Editor → New query → pega TODO este archivo → Run.
-- Se puede ejecutar más de una vez sin romper nada.
-- =====================================================================

-- =====================================================================
-- El Rey Peruano · Esquema de base de datos y permisos (Supabase / PostgreSQL)
-- Ejecutar UNA vez en Supabase: SQL Editor → pegar todo → Run.
-- Después ejecutar seed.sql y luego crear al dueño (ver README).
-- =====================================================================

-- 1) Productos (nombre, descripción y categoría quedan bloqueados para el dueño)
create table if not exists public.products (
  id            text primary key check (id ~ '^[a-z0-9-]{1,80}$'),
  category      text not null,
  category_name text not null,
  name          text not null,
  description   text not null default '',
  price         numeric(10,2) not null
                check (price >= 0.01 and price <= 9999.99),
  sort_order    integer not null default 0,
  updated_at    timestamptz not null default now(),
  updated_by    uuid
);

-- 2) Propietarios: solo los usuarios de esta tabla pueden cambiar precios
create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- 3) Historial de cambios de precio (auditoría, solo lectura para el dueño)
create table if not exists public.price_history (
  id         bigint generated always as identity primary key,
  product_id text not null references public.products (id) on delete cascade,
  old_price  numeric(10,2),
  new_price  numeric(10,2) not null,
  changed_by uuid,
  changed_at timestamptz not null default now()
);
create index if not exists price_history_product_idx on public.price_history (product_id);

-- 4) Trigger: guarda quién y cuándo cambió el precio, y deja historial
create or replace function public.products_before_update()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  if new.price is distinct from old.price then
    insert into public.price_history (product_id, old_price, new_price, changed_by)
    values (old.id, old.price, new.price, auth.uid());
  end if;
  return new;
end;
$$;

drop trigger if exists trg_products_before_update on public.products;
revoke execute on function public.products_before_update() from public, anon, authenticated;

create trigger trg_products_before_update
before update on public.products
for each row execute function public.products_before_update();

-- 5) Función auxiliar: ¿el usuario actual es propietario?
create or replace function public.es_propietario()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

-- 6) Row Level Security
alter table public.products      enable row level security;
alter table public.admins        enable row level security;
alter table public.price_history enable row level security;

drop policy if exists "productos: lectura publica" on public.products;
create policy "productos: lectura publica"
  on public.products for select
  to anon, authenticated
  using (true);

drop policy if exists "productos: propietario actualiza" on public.products;
create policy "productos: propietario actualiza"
  on public.products for update
  to authenticated
  using ((select public.es_propietario()))
  with check ((select public.es_propietario()));

drop policy if exists "admins: ver mi fila" on public.admins;
create policy "admins: ver mi fila"
  on public.admins for select
  to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "historial: propietario lee" on public.price_history;
create policy "historial: propietario lee"
  on public.price_history for select
  to authenticated
  using ((select public.es_propietario()));

-- 7) Permisos por columna: el dueño SOLO puede modificar "price".
--    Nadie (desde la web) puede crear ni borrar productos ni tocar admins.
revoke all on public.products      from anon, authenticated;
revoke all on public.admins        from anon, authenticated;
revoke all on public.price_history from anon, authenticated;

grant select on public.products to anon, authenticated;
grant update (price) on public.products to authenticated;
grant select on public.admins to authenticated;
grant select on public.price_history to authenticated;

revoke execute on function public.es_propietario() from public, anon;
grant execute on function public.es_propietario() to authenticated;


-- ===== Productos y precios iniciales =====
-- Productos y precios iniciales (tomados de elreyperuano.com).
-- Generado por scripts/clonar/convertir.mjs. Ejecutar DESPUÉS de schema.sql.
insert into public.products (id, category, category_name, name, description, price, sort_order) values
  ('ceviche-mixto', 'ceviches', 'Ceviches', 'CEVICHE MIXTO', 'Combinación de mariscos frescos marinados en limón', 8.50, 1),
  ('ceviche-de-mero', 'ceviches', 'Ceviches', 'CEVICHE DE MERO', 'Mero fresco marinado en limón', 8.50, 2),
  ('ceviche-de-corvina', 'ceviches', 'Ceviches', 'CEVICHE DE CORVINA', 'Corvina fresca marinada en limón', 10.50, 3),
  ('ceviche-de-pescado-y-camaron', 'ceviches', 'Ceviches', 'CEVICHE DE PESCADO Y CAMARÓN', 'Mezcla de pescado y camarón en limón', 9.50, 4),
  ('ceviche-de-camaron', 'ceviches', 'Ceviches', 'CEVICHE DE CAMARÓN', 'Camarón fresco marinado en limón', 10.50, 5),
  ('ceviche-de-conchas-negras', 'ceviches', 'Ceviches', 'CEVICHE DE CONCHAS NEGRAS', 'Preparación tradicional disponible fines de semana (viernes, sábado y domingo)', 9.50, 6),
  ('ceviche-de-carretillero', 'ceviches', 'Ceviches', 'CEVICHE DE CARRETILLERO', 'Chicharron mixto, yuca frita y ceviche (mixto/mero)', 18.50, 7),
  ('2-pollos-al-cilindro', 'pollos', 'Pollos al cilindro', '2 POLLOS AL CILINDRO', 'Porción de papas, ensalada, Inca Cola litro y salsas de la casa', 21.99, 1),
  ('pollo-entero', 'pollos', 'Pollos al cilindro', 'POLLO ENTERO', 'Porción de papas, ensalada, Inca Cola litro y salsas de la casa', 12.75, 2),
  ('medio-pollo', 'pollos', 'Pollos al cilindro', 'MEDIO POLLO', 'Porción de papas, ensalada, Inca Cola litro y salsas de la casa', 8.75, 3),
  ('cuarto-de-pollo', 'pollos', 'Pollos al cilindro', '1/4 DE POLLO', 'Porción individual de pollo al cilindro', 4.75, 4),
  ('octavo-de-pollo', 'pollos', 'Pollos al cilindro', '1/8 DE POLLO', 'Arroz, papas, consomé, ensalada y cola personal', 3.50, 5),
  ('pollo-vacio', 'pollos', 'Pollos al cilindro', 'POLLO VACÍO', 'Solo pollo sin acompañamientos', 9.99, 6),
  ('mostrito', 'pollos', 'Pollos al cilindro', 'MOSTRITO', 'Arroz chaufa, papas fritas, 1/4 de pollo y cola personal', 6.75, 7),
  ('mini-mostrito', 'pollos', 'Pollos al cilindro', 'MINI MOSTRITO', 'Arroz chaufa, papas fritas, porción de pollo y cola personal', 4.75, 8),
  ('papi-pollo', 'pollos', 'Pollos al cilindro', 'PAPI POLLO', 'Papas fritas y porción de pollo', 2.50, 9),
  ('tacu-tacu-con-lomo-saltado', 'criollos', 'Platos criollos', 'TACU TACU CON LOMO SALTADO', 'Arroz con frejol y salsa de mariscos', 9.50, 1),
  ('arroz-con-pato', 'criollos', 'Platos criollos', 'ARROZ CON PATO', 'Arroz verde, alverjas y ensalada criolla (1/4)', 12.50, 2),
  ('lomo-saltado', 'criollos', 'Platos criollos', 'LOMO SALTADO', 'Clásico salteado con carne, cebolla y tomate', 9.50, 3),
  ('chicharron-de-pollo', 'criollos', 'Platos criollos', 'CHICHARRÓN DE POLLO', 'Pollo crujiente acompañado de guarnición', 6.50, 4),
  ('pollo-a-la-plancha', 'criollos', 'Platos criollos', 'POLLO A LA PLANCHA', 'Pechuga a la plancha con acompañamiento', 7.50, 5),
  ('tallarin-salteado-con-pollo', 'criollos', 'Platos criollos', 'TALLARÍN SALTEADO CON POLLO', 'Fideos salteados al estilo oriental con pollo', 7.50, 6),
  ('tallarin-saltado-con-lomo', 'criollos', 'Platos criollos', 'TALLARÍN SALTADO CON LOMO', 'Fideos salteados con jugoso lomo', 9.50, 7),
  ('tallarin-saltado-mixto', 'criollos', 'Platos criollos', 'TALLARÍN SALTADO MIXTO', 'Fideos salteados con combinación de carnes', 9.50, 8),
  ('pescado-a-la-plancha', 'especiales', 'Especiales', 'PESCADO A LA PLANCHA', 'Filete a la plancha con acompañamiento', 8.50, 1),
  ('pescado-frito', 'especiales', 'Especiales', 'PESCADO FRITO', 'Pescado crujiente acompañado de guarnición', 8.50, 2),
  ('jalea-mixta', 'especiales', 'Especiales', 'JALEA MIXTA', 'Crujiente combinación de mariscos fritos', 12.50, 3),
  ('chicharron-mixto', 'especiales', 'Especiales', 'CHICHARRÓN MIXTO', 'Mariscos crujientes acompañados con guarnición', 12.50, 4),
  ('chicharron-de-pescado', 'especiales', 'Especiales', 'CHICHARRÓN DE PESCADO', 'Pescado crujiente acompañado de guarnición', 12.50, 5),
  ('pescado-apanado', 'especiales', 'Especiales', 'PESCADO APANADO', 'Filete empanizado dorado y crocante', 8.50, 6),
  ('chaufa-de-mariscos', 'especialidades', 'Especialidades', 'CHAUFA DE MARISCOS', 'Arroz salteado con variedad de mariscos', 12.50, 1),
  ('chaufa-de-camarones', 'especialidades', 'Especialidades', 'CHAUFA DE CAMARONES', 'Arroz salteado con camarones al estilo oriental', 12.50, 2),
  ('arroz-con-conchas-negras', 'especialidades', 'Especialidades', 'ARROZ CON CONCHAS NEGRAS', 'Arroz preparado con conchas negras frescas', 12.50, 3),
  ('arroz-con-camaron', 'especialidades', 'Especialidades', 'ARROZ CON CAMARÓN', 'Arroz salteado con camarón y especias', 10.50, 4),
  ('picante-de-mariscos', 'especialidades', 'Especialidades', 'PICANTE DE MARISCOS', 'Guiso de mariscos en salsa ligeramente picante', 9.50, 5),
  ('arroz-con-mariscos', 'especialidades', 'Especialidades', 'ARROZ CON MARISCOS', 'Arroz tradicional con mezcla de mariscos', 9.50, 6),
  ('tacu-tacu-con-salsa-de-mariscos', 'especialidades', 'Especialidades', 'TACU TACU CON SALSA DE MARISCOS', 'Arroz con frejol acompañado de salsa de mariscos', 9.50, 7),
  ('leche-de-tigre', 'entradas', 'Entradas', 'LECHE DE TIGRE', 'Preparación peruana cítrica y refrescante a base de limón', 6.50, 1),
  ('leche-de-pantera', 'entradas', 'Entradas', 'LECHE DE PANTERA', 'Versión intensa con mariscos y sabor concentrado', 6.50, 2),
  ('causa-de-camaron', 'entradas', 'Entradas', 'CAUSA DE CAMARÓN', 'Causa limeña rellena de camarón', 6.50, 3),
  ('causa-de-pollo', 'entradas', 'Entradas', 'CAUSA DE POLLO', 'Causa limeña rellena de pollo', 6.50, 4),
  ('causa-de-atun', 'entradas', 'Entradas', 'CAUSA DE ATÚN', 'Causa limeña rellena de atún', 6.50, 5),
  ('papa-a-la-huancaina', 'entradas', 'Entradas', 'PAPA A LA HUANCAÍNA', 'Papas con cremosa salsa de ají amarillo', 6.50, 6),
  ('jarra-de-chicha-morada', 'bebidas', 'Bebidas', 'JARRA DE CHICHA MORADA', 'Bebida tradicional peruana de maíz morado', 5.00, 1),
  ('jarra-de-limonada', 'bebidas', 'Bebidas', 'JARRA DE LIMONADA', 'Refrescante limonada natural', 3.50, 2),
  ('jarra-de-maracuya', 'bebidas', 'Bebidas', 'JARRA DE MARACUYÁ', 'Bebida tropical de maracuyá', 4.50, 3),
  ('inca-cola-peruana', 'bebidas', 'Bebidas', 'INCA COLA PERUANA', 'Gaseosa tradicional del Perú', 3.00, 4),
  ('gaseosas-personales', 'bebidas', 'Bebidas', 'GASEOSAS PERSONALES', 'Coca Cola o Sprite', 1.00, 5),
  ('pilsener-litro', 'bebidas', 'Bebidas', 'PILSENER (LITRO)', 'Cerveza nacional', 4.50, 6),
  ('club-litro', 'bebidas', 'Bebidas', 'CLUB (LITRO)', 'Cerveza nacional', 4.50, 7),
  ('cusquena-negra', 'bebidas', 'Bebidas', 'CUSQUEÑA NEGRA', 'Cerveza peruana oscura', 3.00, 8),
  ('cusquena-de-trigo', 'bebidas', 'Bebidas', 'CUSQUEÑA DE TRIGO', 'Cerveza peruana de trigo', 3.00, 9),
  ('cusquena-dorada', 'bebidas', 'Bebidas', 'CUSQUEÑA DORADA', 'Cerveza peruana rubia', 3.00, 10),
  ('cristal', 'bebidas', 'Bebidas', 'CRISTAL', 'Cerveza peruana clásica', 3.00, 11),
  ('pilsen-callao', 'bebidas', 'Bebidas', 'PILSEN CALLAO', 'Cerveza peruana tradicional', 3.00, 12),
  ('agua', 'bebidas', 'Bebidas', 'AGUA', 'Agua purificada', 1.00, 13),
  ('batido-de-mora', 'bebidas', 'Bebidas', 'BATIDO DE MORA', 'Bebida natural de mora', 2.50, 14),
  ('batido-de-fresa', 'bebidas', 'Bebidas', 'BATIDO DE FRESA', 'Bebida natural de fresa', 2.50, 15),
  ('batido-de-guanabana', 'bebidas', 'Bebidas', 'BATIDO DE GUANÁBANA', 'Bebida cremosa de guanábana', 2.50, 16),
  ('arroz', 'porciones', 'Porciones', 'ARROZ', 'Porción de arroz blanco', 2.00, 1),
  ('porcion-de-choclo', 'porciones', 'Porciones', 'PORCIÓN DE CHOCLO', 'Choclo cocido tradicional', 2.00, 2),
  ('porcion-de-camote', 'porciones', 'Porciones', 'PORCIÓN DE CAMOTE', 'Camote cocido o frito', 1.50, 3),
  ('porcion-de-yuca-frita', 'porciones', 'Porciones', 'PORCIÓN DE YUCA FRITA', 'Yuca dorada y crujiente', 3.50, 4),
  ('porcion-de-tostado', 'porciones', 'Porciones', 'PORCIÓN DE TOSTADO', 'Maíz tostado tradicional', 2.50, 5),
  ('porcion-de-chifle', 'porciones', 'Porciones', 'PORCIÓN DE CHIFLE', 'Plátano frito crocante', 2.50, 6)
on conflict (id) do update set
  category = excluded.category, category_name = excluded.category_name,
  name = excluded.name, description = excluded.description, sort_order = excluded.sort_order;
-- Nota: si el producto ya existe NO se pisa el precio que haya puesto el dueño.


-- ===== Dar permiso de precios al dueño =====
insert into public.admins (user_id)
select id from auth.users where lower(email) = 'elrey@peruano.com'
on conflict (user_id) do nothing;

-- ===== Comprobación (debe mostrar 65 productos y 1 propietario) =====
select (select count(*) from public.products) as productos,
       (select count(*) from public.admins)   as propietarios;
