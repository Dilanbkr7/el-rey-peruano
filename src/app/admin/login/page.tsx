import { redirect } from "next/navigation";
import LoginForm from "@/components/LoginForm";
import { crearClienteServidor } from "@/lib/supabase/server";
import { supabaseConfigurado } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export default async function Login() {
  if (supabaseConfigurado) {
    const supabase = await crearClienteServidor();
    const { data } = await supabase.auth.getUser();
    if (data.user) redirect("/admin");
  }
  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-oro">EL REY PERUANO</p>
          <h1 className="mt-2 text-2xl font-semibold">Panel de administración</h1>
          <p className="mt-1 text-sm text-zinc-400">Ingresa para actualizar los precios</p>
        </div>
        {supabaseConfigurado ? (
          <LoginForm />
        ) : (
          <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-200">
            Falta configurar Supabase (variables NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY).
            Revisa el README.
          </p>
        )}
      </div>
    </main>
  );
}
