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
