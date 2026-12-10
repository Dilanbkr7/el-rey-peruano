// Página de una categoría del menú: platos con su precio vigente (Supabase)
// y botón para pedir cada uno por WhatsApp.
import Link from "next/link";
import { obtenerPlatos, formatoPrecio, type Plato } from "@/lib/precios";
import { CATEGORIAS, categoria, enlaceWhatsApp } from "@/lib/sitio";
import BandaTitulo from "./BandaTitulo";
import { IconoWhatsApp } from "./Iconos";
import Precio from "./Precio";

function TarjetaPlato({ p }: { p: Plato }) {
  const precio = formatoPrecio(p.precio);
  const mensaje = `Hola, quiero pedir: ${p.nombre} - ${p.descripcion} - ${precio}`;
  return (
    <li className="group flex items-center gap-4 rounded-2xl border border-linea bg-panel p-4 transition-colors hover:border-oro/50 sm:p-5">
      <div className="min-w-0 flex-1">
        <h3 className="text-[0.95rem] font-semibold tracking-wide text-crema uppercase">{p.nombre}</h3>
        <p className="mt-1 text-sm leading-relaxed text-suave">{p.descripcion}</p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-2.5 border-l border-linea pl-4 sm:pl-5">
        <Precio valor={p.precio} className="text-[1.75rem] sm:text-[2rem]" />
        <a
          href={enlaceWhatsApp(mensaje)}
          target="_blank"
          rel="noopener"
          aria-label={`Pedir ${p.nombre} por WhatsApp`}
          className="inline-flex items-center gap-1.5 rounded-full border border-whatsapp/60 px-3 py-1.5 text-xs font-semibold text-whatsapp transition-colors hover:bg-whatsapp hover:text-black"
        >
          <IconoWhatsApp className="size-3.5" /> Pedir
        </a>
      </div>
    </li>
  );
}

export default async function PaginaMenu({ slug }: { slug: string }) {
  const cat = categoria(slug);
  const platos = (await obtenerPlatos()).filter((p) => p.categoria === slug);
  const porId = new Map(platos.map((p) => [p.id, p]));
  const grupos = cat.grupos
    ? cat.grupos.map((g) => ({ titulo: g.titulo, platos: g.ids.map((id) => porId.get(id)!).filter(Boolean) }))
    : [{ titulo: "", platos }];

  return (
    <>
      <BandaTitulo
        fondo={cat.marco}
        antetitulo="Nuestro menú"
        titulo={cat.titulo}
        subtitulo="Ven y disfruta lo mejor de la gastronomía peruana."
      />

      <nav aria-label="Categorías" className="sticky top-[calc(1.75rem+4rem)] z-30 border-b border-linea bg-fondo/90 backdrop-blur-md md:top-[calc(1.75rem+4.5rem)]">
        <ul className="contenedor flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {CATEGORIAS.map((c) => (
            <li key={c.slug} className="shrink-0">
              <Link
                href={`/${c.slug}`}
                aria-current={c.slug === slug ? "page" : undefined}
                className={`block rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
                  c.slug === slug ? "border-oro bg-oro text-black" : "border-linea text-crema/85 hover:border-oro hover:text-oro-claro"
                }`}
              >
                {c.nombre}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="contenedor py-10 md:py-14">
        {grupos.map((g) => (
          <section key={g.titulo || "platos"} className="mb-10 last:mb-0">
            {g.titulo && (
              <h2 className="mb-5 flex items-center gap-4 font-serif text-2xl text-oro">
                {g.titulo}
                <span className="h-px flex-1 bg-linea" />
              </h2>
            )}
            <ul className="grid gap-3 lg:grid-cols-2 lg:gap-4">
              {g.platos.map((p) => (
                <TarjetaPlato key={p.id} p={p} />
              ))}
            </ul>
          </section>
        ))}

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-suave">Toca “Pedir” y te atendemos por WhatsApp.</p>
          <Link href="/#menu" className="boton boton-borde">
            ← Volver al menú
          </Link>
        </div>
      </div>
    </>
  );
}
