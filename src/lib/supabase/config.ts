// Lee la configuración pública de Supabase (va en .env.local / variables de Cloudflare).
// La "publishable key" (o la antigua "anon key") es pública por diseño: la seguridad
// la dan las políticas RLS y los permisos por columna de supabase/schema.sql.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabaseConfigurado = Boolean(SUPABASE_URL && SUPABASE_KEY);
