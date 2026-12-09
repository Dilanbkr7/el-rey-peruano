import { redirect } from "next/navigation";
import PriceEditor from "@/components/PriceEditor";
import { crearClienteServidor } from "@/lib/supabase/server";
import { supabaseConfigurado } from "@/lib/supabase/config";
import { ORDEN_CATEGORIAS, type Producto } from "@/lib/precios";
import { cerrarSesion } from "./actions";

export const dynamic = "force-dynamic";

export default async function Admin() {
  if (!supabaseConfigurado) redirect("/admin/login");
  const supabase = await crearClienteServidor();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/admin/login");

  const { data: esDueno } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", auth.user.id)
    .maybeSingle();

  const { data, error } = await supabase
    .from("products")
    .select("id, category, category_name, name, description, price, sort_order")
    .order("sort_order");

  const productos = ((data ?? []) as Producto[])
    .map((p) => ({ ...p, price: Number(p.price) }))
    .sort(
      (a, b) =>
        ORDEN_CATEGORIAS.indexOf(a.category) - ORDEN_CATEGORIAS.indexOf(b.category) || a.sort_order - b.sort_order
    );

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-black/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.3em] text-oro">EL REY PERUANO</p>
            <p className="text-sm text-zinc-300">Panel de administración</p>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" target="_blank" className="hidden text-sm text-zinc-300 underline-offset-4 hover:underline sm:inline">
              Ver página
            </a>
            <form action={cerrarSesion}>
              <button className="rounded-full border border-white/20 px-4 py-1.5 text-sm hover:bg-white/10">Salir</button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 pb-32 pt-6">
        <h1 className="text-2xl font-semibold">Administrar precios</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Sesión: {auth.user.email}. Los nombres, fotografías y descripciones están bloqueados; solo puedes cambiar precios.
        </p>
        {!esDueno && (
          <p className="mt-4 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200">
            Esta cuenta no tiene permiso para cambiar precios. Pide que la agreguen como propietario (tabla admins).
          </p>
        )}
        {error && (
          <p className="mt-4 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200">
            No se pudieron cargar los productos: {error.message}
          </p>
        )}
        <PriceEditor productos={productos} />
      </main>
    </div>
  );
}
