"use client";

import { useMemo, useState, useTransition } from "react";
import { guardarPrecios } from "@/app/admin/actions";
import type { Producto } from "@/lib/precios";

const aTexto = (n: number) => n.toFixed(2);
const PRECIO_VALIDO = /^\d{1,4}([.,]\d{1,2})?$/;
const aNumero = (s: string) => Number(s.replace(",", "."));

export default function PriceEditor({ productos }: { productos: Producto[] }) {
  const [base, setBase] = useState(() => Object.fromEntries(productos.map((p) => [p.id, p.price])));
  const [valores, setValores] = useState(() => Object.fromEntries(productos.map((p) => [p.id, aTexto(p.price)])));
  const [filtro, setFiltro] = useState("");
  const [aviso, setAviso] = useState<{ ok: boolean; mensaje: string } | null>(null);
  const [guardando, startTransition] = useTransition();

  const invalidos = useMemo(
    () => new Set(Object.entries(valores).filter(([, v]) => !PRECIO_VALIDO.test(v.trim()) || aNumero(v) <= 0).map(([id]) => id)),
    [valores]
  );
  const cambiados = useMemo(
    () => productos.filter((p) => !invalidos.has(p.id) && aNumero(valores[p.id]) !== base[p.id]).map((p) => p.id),
    [productos, valores, base, invalidos]
  );

  const grupos = useMemo(() => {
    const f = filtro.trim().toLowerCase();
    const mapa = new Map<string, Producto[]>();
    for (const p of productos) {
      if (f && !`${p.name} ${p.category_name}`.toLowerCase().includes(f)) continue;
      if (!mapa.has(p.category_name)) mapa.set(p.category_name, []);
      mapa.get(p.category_name)!.push(p);
    }
    return [...mapa];
  }, [productos, filtro]);

  function guardar() {
    if (invalidos.size) {
      setAviso({ ok: false, mensaje: "Revisa los precios marcados en rojo (ej.: 8.50)." });
      return;
    }
    const lista = cambiados.map((id) => ({ id, price: aNumero(valores[id]) }));
    startTransition(async () => {
      const r = await guardarPrecios(lista);
      setAviso(r);
      if (r.guardados?.length) {
        setBase((b) => {
          const n = { ...b };
          for (const id of r.guardados!) n[id] = aNumero(valores[id]);
          return n;
        });
        setValores((v) => {
          const n = { ...v };
          for (const id of r.guardados!) n[id] = aTexto(aNumero(v[id]));
          return n;
        });
      }
    });
  }

  return (
    <>
      <input
        type="search"
        placeholder="Buscar producto…"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
        className="mt-6 w-full rounded-lg border border-white/15 bg-zinc-900 px-3 py-2.5 outline-none focus:border-oro"
      />

      {grupos.map(([categoria, lista]) => (
        <section key={categoria} className="mt-8">
          <h2 className="mb-3 text-sm font-semibold tracking-[0.2em] text-oro uppercase">{categoria}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {lista.map((p) => {
              const malo = invalidos.has(p.id);
              const cambiado = cambiados.includes(p.id);
              return (
                <div
                  key={p.id}
                  className={`flex items-center justify-between gap-4 rounded-xl border bg-zinc-900/70 p-4 ${
                    malo ? "border-red-500/60" : cambiado ? "border-oro/70" : "border-white/10"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-medium leading-tight">{p.name}</p>
                    {p.description && <p className="mt-1 text-xs text-zinc-400">{p.description}</p>}
                  </div>
                  <label className="shrink-0 text-right">
                    <span className="block text-[11px] text-zinc-400">Precio de venta</span>
                    <span className="mt-1 flex items-center gap-1">
                      <span className="text-zinc-400">$</span>
                      <input
                        inputMode="decimal"
                        aria-label={`Precio de ${p.name}`}
                        aria-invalid={malo}
                        value={valores[p.id]}
                        onChange={(e) => setValores((v) => ({ ...v, [p.id]: e.target.value }))}
                        className="w-24 rounded-lg border border-white/15 bg-black/40 px-2 py-1.5 text-right text-lg tabular-nums outline-none focus:border-oro"
                      />
                      <span className="text-xs text-zinc-400">USD</span>
                    </span>
                  </label>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <div className="fixed inset-x-0 bottom-0 border-t border-white/10 bg-black/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <p className={`text-sm ${aviso ? (aviso.ok ? "text-emerald-300" : "text-red-300") : "text-zinc-400"}`} role="status">
            {aviso?.mensaje ??
              (cambiados.length ? `${cambiados.length} precio(s) sin guardar` : "Sin cambios pendientes")}
          </p>
          <button
            onClick={guardar}
            disabled={guardando || (!cambiados.length && !invalidos.size)}
            className="rounded-full bg-oro px-6 py-2.5 font-semibold text-black transition hover:bg-oro-claro disabled:opacity-50"
          >
            {guardando ? "Guardando…" : "Guardar cambios"}
          </button>
        </div>
      </div>
    </>
  );
}
