"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { crearClienteServidor } from "@/lib/supabase/server";

export type EstadoLogin = { error?: string; email?: string };

const credenciales = z.object({
  email: z.string().trim().toLowerCase().email("Correo no válido"),
  password: z.string().min(6, "Contraseña no válida"),
});

export async function iniciarSesion(_: EstadoLogin, form: FormData): Promise<EstadoLogin> {
  const datos = credenciales.safeParse({ email: form.get("email"), password: form.get("password") });
  const email = String(form.get("email") ?? "");
  if (!datos.success) return { error: "Correo o contraseña incorrectos.", email };
  const supabase = await crearClienteServidor();
  const { error } = await supabase.auth.signInWithPassword(datos.data);
  if (error) return { error: "Correo o contraseña incorrectos.", email };
  redirect("/admin");
}

export async function cerrarSesion() {
  const supabase = await crearClienteServidor();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// Mismas reglas que la base de datos (schema.sql): entre 0.01 y 9999.99, máximo 2 decimales.
const precio = z
  .number()
  .finite()
  .min(0.01, "El precio debe ser mayor que 0")
  .max(9999.99, "Precio demasiado alto")
  .refine((n) => Math.abs(Math.round(n * 100) - n * 100) < 1e-6, "Máximo 2 decimales");

const cambios = z
  .array(z.object({ id: z.string().regex(/^[a-z0-9-]{1,80}$/), price: precio }))
  .min(1)
  .max(200);

export type ResultadoGuardar = { ok: boolean; mensaje: string; guardados?: string[] };

export async function guardarPrecios(entrada: unknown): Promise<ResultadoGuardar> {
  const datos = cambios.safeParse(entrada);
  if (!datos.success) return { ok: false, mensaje: datos.error.issues[0]?.message ?? "Datos no válidos" };

  const supabase = await crearClienteServidor();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return { ok: false, mensaje: "Tu sesión expiró. Vuelve a iniciar sesión." };

  const guardados: string[] = [];
  for (const c of datos.data) {
    // Solo se envía la columna price: la base de datos rechaza cualquier otra.
    const { data, error } = await supabase
      .from("products")
      .update({ price: Math.round(c.price * 100) / 100 })
      .eq("id", c.id)
      .select("id");
    if (error || !data?.length) {
      return {
        ok: false,
        mensaje: `No se pudo guardar "${c.id}". ${error?.message ?? "Sin permiso para modificar precios."}`,
        guardados,
      };
    }
    guardados.push(c.id);
  }
  return { ok: true, mensaje: `Precios actualizados (${guardados.length}). Ya se ven en la página.`, guardados };
}
