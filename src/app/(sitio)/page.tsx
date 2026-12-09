import Link from "next/link";
import Foto from "@/components/sitio/Foto";
import { IconoFlecha, IconoWhatsApp } from "@/components/sitio/Iconos";
import { formatoPrecio, obtenerPlatos } from "@/lib/precios";
import { CATEGORIAS, enlaceWhatsApp, metadatos } from "@/lib/sitio";

export const dynamic = "force-dynamic";
export const metadata = metadatos(
  "/",
  "Ceviches Frescos y Pollo Asado en El Rey Peruano | El Rey Peruano",
  "Descubre los mejores ceviches frescos, pollo asado jugoso y bebidas refrescantes en El Rey Peruano. Realiza pedidos fáciles y disfruta de una experiencia culinaria única."
);

export default async function Inicio() {
  const platos = await obtenerPlatos();
  const desde = (slug: string) => Math.min(...platos.filter((p) => p.categoria === slug).map((p) => p.precio));

  return (
    <>
      {/* PORTADA: ceviche mixto */}
      <section className="relative isolate overflow-hidden">
        <Foto nombre="marco-ceviches" alt="" sizes="100vw" prioridad className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/55 to-fondo lg:bg-gradient-to-r lg:from-black/85 lg:via-black/55 lg:to-black/30" />
        <div className="contenedor grid items-center gap-6 pt-10 pb-14 md:pt-14 lg:min-h-[34rem] lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:py-16 xl:min-h-[38rem]">
          <div className="text-center lg:text-left">
            <p className="antetitulo">Gastronomía peruana · Quito</p>
            <h1 className="titulo-xl mt-4 text-balance">
              Ceviche <span className="text-oro">Mixto</span>
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-pretty text-[0.95rem] leading-relaxed text-crema/85 md:text-base lg:mx-0">
              Ceviche Mixto preparado con pescado fresco, camarones, calamar y pulpo, marinados en jugo de limón recién
              exprimido, con el equilibrio perfecto entre acidez y frescura marina.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href="/ceviches" className="boton boton-oro">
                Comprar <IconoFlecha className="size-4" />
              </Link>
              <a href="#menu" className="boton boton-borde">
                Ver menú
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md sm:max-w-lg lg:max-w-none">
            <div className="absolute inset-[12%] -z-10 rounded-full bg-oro/20 blur-3xl" />
            <Foto
              nombre="plato-ceviche"
              alt="Plato de ceviche mixto con camote, choclo y lechuga"
              sizes="(min-width: 1024px) 560px, (min-width: 640px) 512px, 90vw"
              prioridad
              className="h-auto w-full drop-shadow-[0_25px_35px_rgba(0,0,0,.6)]"
            />
          </div>
        </div>
      </section>

      {/* POLLO AL CILINDRO */}
      <section className="relative isolate overflow-hidden border-y border-linea">
        <Foto nombre="fondo-pollo" alt="" sizes="100vw" className="absolute inset-0 -z-20 size-full object-cover object-[center_70%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black from-20% via-black/45 to-black/85 md:from-10%" />
        <div className="contenedor grid items-center gap-6 py-14 md:py-16 lg:grid-cols-2 lg:gap-12">
          <div className="order-2 mx-auto w-full max-w-sm sm:max-w-md lg:order-1 lg:max-w-lg">
            <Foto
              nombre="plato-pollo"
              alt="Pollo al cilindro con papas fritas, ensalada, salsas e Inca Cola"
              sizes="(min-width: 1024px) 512px, (min-width: 640px) 448px, 85vw"
              className="h-auto w-full drop-shadow-[0_25px_35px_rgba(0,0,0,.7)]"
            />
          </div>
          <div className="order-1 text-center lg:order-2 lg:text-left">
            <p className="antetitulo">Especialidad de la casa</p>
            <h2 className="titulo-lg mt-3">
              Pollo al <span className="text-oro">Cilindro</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[0.95rem] leading-relaxed text-crema/85 lg:mx-0">
              Pollo asado jugoso, acompañado de papas, ensalada, Inca Cola y salsas de la casa. Desde{" "}
              <strong className="text-oro-claro">{formatoPrecio(desde("pollos"))}</strong>.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href="/pollos" className="boton boton-oro">
                Comprar <IconoFlecha className="size-4" />
              </Link>
              <a href={enlaceWhatsApp("Hola, quiero pedir pollo al cilindro")} target="_blank" rel="noopener" className="boton boton-borde">
                <IconoWhatsApp className="size-4" /> Pedir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* MENÚ */}
      <section id="menu" className="contenedor py-14 md:py-20">
        <div className="text-center">
          <p className="antetitulo">Nuestro menú</p>
          <h2 className="titulo-lg mt-3">Elige tu antojo</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-suave md:text-base">Ven y disfruta lo mejor de la gastronomía peruana.</p>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:gap-4 lg:grid-cols-4">
          {CATEGORIAS.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/${c.slug}`}
                className="group relative isolate flex aspect-[4/3] flex-col px-2 sm:aspect-[16/9] items-center justify-center overflow-hidden rounded-2xl border border-linea text-center transition-colors hover:border-oro/70 lg:aspect-[4/3]"
              >
                <Foto
                  nombre={c.marco}
                  alt=""
                  sizes="(min-width: 1024px) 300px, 50vw"
                  className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-black/45 transition-colors group-hover:bg-black/35" />
                <h3 className="font-serif text-lg text-crema sm:text-2xl drop-shadow-[0_2px_8px_rgba(0,0,0,.9)] md:text-[1.7rem]">{c.nombre}</h3>
                <p className="mt-1 text-[0.65rem] font-semibold tracking-[0.14em] sm:text-xs text-oro-claro uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,.9)]">
                  Desde {formatoPrecio(desde(c.slug))}
                </p>
                <span className="mt-3 hidden items-center sm:inline-flex gap-1 rounded-full border border-crema/40 bg-black/40 px-3 py-1 text-[0.7rem] font-semibold tracking-wide text-crema transition-colors group-hover:border-oro group-hover:text-oro-claro">
                  Ver menú <IconoFlecha className="size-3" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* TRADICIÓN */}
      <section className="relative isolate overflow-hidden">
        <Foto nombre="foto-lomo" alt="" sizes="100vw" className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-black/65" />
        <div className="contenedor flex flex-col items-center py-16 text-center md:py-24">
          <p className="antetitulo">Tradición &amp; Sabor peruano</p>
          <p className="mt-4 text-sm font-semibold tracking-[0.4em] text-crema/80 uppercase">Restaurant</p>
          <h2 className="titulo-xl mt-2">“El Rey Peruano”</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/como-ordenar" className="boton boton-oro">
              Cómo ordenar
            </Link>
            <Link href="/ubicaciones" className="boton boton-borde">
              Ubicación y horario
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
