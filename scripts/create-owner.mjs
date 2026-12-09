// Crea (o actualiza) la cuenta del dueño en Supabase Auth y le da permiso de precios.
// La contraseña NUNCA se guarda en el código: se pasa por variables de entorno.
//
// PowerShell (Windows):
//   $env:SUPABASE_URL="https://xxxx.supabase.co"
//   $env:SUPABASE_SERVICE_ROLE_KEY="(clave secreta: Settings → API Keys → secret / service_role)"
//   $env:OWNER_EMAIL="correo-del-dueño"
//   $env:OWNER_PASSWORD="contraseña-inicial"
//   node scripts/create-owner.mjs
//
// La clave service_role es secreta: úsala solo en tu computadora, nunca en .env.local
// del proyecto desplegado ni en GitHub.
import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const email = (process.env.OWNER_EMAIL || "").trim().toLowerCase();
const password = process.env.OWNER_PASSWORD || "";

if (!url || !key || !email || !password) {
  console.error("Faltan variables: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, OWNER_EMAIL y OWNER_PASSWORD.");
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

let userId;
const { data: creado, error } = await supabase.auth.admin.createUser({
  email,
  password,
  email_confirm: true, // no requiere confirmar el correo
  app_metadata: { role: "propietario" },
});

if (error) {
  // ¿ya existía? lo buscamos y le actualizamos la contraseña
  const { data: lista, error: e2 } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
  if (e2) throw e2;
  const existente = lista.users.find((u) => u.email?.toLowerCase() === email);
  if (!existente) {
    console.error("No se pudo crear el usuario:", error.message);
    process.exit(1);
  }
  const { error: e3 } = await supabase.auth.admin.updateUserById(existente.id, { password, email_confirm: true });
  if (e3) throw e3;
  userId = existente.id;
  console.log("El usuario ya existía: contraseña actualizada.");
} else {
  userId = creado.user.id;
  console.log("Usuario creado.");
}

const { error: e4 } = await supabase.from("admins").upsert({ user_id: userId });
if (e4) {
  console.error("No se pudo registrar como propietario. ¿Ejecutaste supabase/schema.sql?", e4.message);
  process.exit(1);
}
console.log(`Listo: ${email} es propietario y puede cambiar precios en /admin.`);
