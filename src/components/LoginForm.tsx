"use client";

import { useActionState } from "react";
import { iniciarSesion, type EstadoLogin } from "@/app/admin/actions";

export default function LoginForm() {
  const [estado, accion, pendiente] = useActionState<EstadoLogin, FormData>(iniciarSesion, {});
  return (
    <form action={accion} className="space-y-4 rounded-2xl border border-white/10 bg-zinc-900/60 p-6 shadow-xl">
      <label className="block">
        <span className="text-sm text-zinc-300">Correo</span>
        <input
          name="email"
          type="email"
          autoComplete="username"
          defaultValue={estado.email}
          required
          className="mt-1 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2.5 outline-none focus:border-oro"
        />
      </label>
      <label className="block">
        <span className="text-sm text-zinc-300">Contraseña</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="mt-1 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2.5 outline-none focus:border-oro"
        />
      </label>
      {estado.error && (
        <p role="alert" className="text-sm text-red-300">
          {estado.error}
        </p>
      )}
      <button
        disabled={pendiente}
        className="w-full rounded-full bg-oro py-2.5 font-semibold text-black transition hover:bg-oro-claro disabled:opacity-60"
      >
        {pendiente ? "Ingresando…" : "Ingresar"}
      </button>
    </form>
  );
}
