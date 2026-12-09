import productosOriginales from "@/content/productos.generated.json";
import { SUPABASE_KEY, SUPABASE_URL, supabaseConfigurado } from "./supabase/config";

export type Producto = {
  id: string;
  category: string;
  category_name: string;
  name: string;
  description: string;
  price: number;
  sort_order: number;
};

// Orden de las categorías en el panel (igual que el menú del sitio).
export const ORDEN_CATEGORIAS = [
  "ceviches",
  "pollos",
  "criollos",
  "especiales",
  "especialidades",
  "entradas",
  "bebidas",
  "porciones",
];

// Precios publicados originalmente (respaldo si Supabase no responde).
const RESPALDO: Record<string, number> = Object.fromEntries(
  productosOriginales.map((p) => [p.id, p.precio])
);

/** Precios actuales: Supabase si está disponible; si no, los del sitio original. */
export async function obtenerPrecios(): Promise<Record<string, number>> {
  if (!supabaseConfigurado) return RESPALDO;
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/products?select=id,price`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!r.ok) throw new Error(`Supabase ${r.status}`);
    const filas = (await r.json()) as { id: string; price: number | string }[];
    const precios = { ...RESPALDO };
    for (const f of filas) precios[f.id] = Number(f.price);
    return precios;
  } catch (e) {
    console.error("No se pudieron leer los precios de Supabase; uso los originales.", e);
    return RESPALDO;
  }
}

export const formatoPrecio = (n: number) => `$${n.toFixed(2)}`;

export type Plato = {
  id: string;
  categoria: string;
  nombre: string;
  descripcion: string;
  precio: number;
};

/**
 * Catálogo del sitio con el precio vigente. Nombres, descripciones y orden son
 * fijos (el dueño solo puede cambiar precios); el precio viene de Supabase.
 */
export async function obtenerPlatos(): Promise<Plato[]> {
  const precios = await obtenerPrecios();
  return productosOriginales
    .slice()
    .sort((a, b) => a.orden - b.orden)
    .map((p) => ({
      id: p.id,
      categoria: p.categoria,
      nombre: p.nombre,
      descripcion: p.descripcion,
      precio: precios[p.id] ?? p.precio,
    }));
}
