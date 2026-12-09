import Link from "next/link";
import Foto from "@/components/sitio/Foto";
import { IconoWhatsApp } from "@/components/sitio/Iconos";
import { obtenerPlatos } from "@/lib/precios";
import { enlaceWhatsApp, metadatos } from "@/lib/sitio";

export const dynamic = "force-dynamic";
export const metadata = metadatos(
  "/como-ordenar",
  "Cómo ordenar en Mar y Brasas fácil y rápido | El Rey Peruano",
  "Aprende a hacer tu pedido online de ceviches, pollo asado y bebidas con pago manual. Sigue pasos sencillos y disfruta en casa."
);

const PASOS = [
  { titulo: "Elige tu plato", texto: "Selecciona entre ceviches, pollo asado y bebidas en nuestro menú.", foto: "foto-sabores", alt: "Variedad de platos peruanos" },
  { titulo: "Confirma tu pedido", texto: "Completa tus datos y elige pago por transferencia o al recibir.", foto: "foto-ceviche", alt: "Ceviche servido en plato blanco" },
  { titulo: "Disfruta en casa", texto: "Recibe la confirmación por WhatsApp y disfruta sin esperas.", foto: "foto-lomo", alt: "Lomo saltado con papas fritas y arroz" },
];

export default async function ComoOrdenar() {
  const totalPlatos = (await obtenerPlatos()).length;
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-linea">
        <Foto nombre="foto-ceviche-cerca" alt="" sizes="100vw" prioridad className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/75 to-black/85 lg:bg-gradient-to-r lg:from-black/90 lg:via-black/70 lg:to-black/30" />
        <div className="contenedor grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.1fr_.9fr]">
          <div className="text-center lg:text-left">
            <p className="antetitulo">Cómo ordenar</p>
            <h1 className="titulo-xl mt-4 text-balance">
              Sabor que une <span className="text-oro">familias</span>
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-pretty leading-relaxed text-crema/85 lg:mx-0">
              En “EL REY PERUANO”, cada plato es una invitación a compartir momentos llenos de sabor y tradición, con ceviches
              frescos y pollo asado jugoso.
            </p>
            <dl className="mx-auto mt-8 grid max-w-md grid-cols-3 divide-x divide-linea rounded-2xl border border-linea bg-black/40 py-4 backdrop-blur lg:mx-0">
              {[
                ["10K", "Clientes felices"],
                ["5★", "Estrellas"],
                [`${totalPlatos}`, "Platos en el menú"],
              ].map(([n, t]) => (
                <div key={t} className="px-2 text-center">
                  <dt className="sr-only">{t}</dt>
                  <dd className="font-serif text-2xl text-oro md:text-3xl">{n}</dd>
                  <dd className="mt-1 text-[0.7rem] leading-tight text-suave uppercase md:text-xs">{t}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href="/#menu" className="boton boton-oro">
                Ordena ya
              </Link>
            </div>
          </div>
          <div className="mx-auto hidden w-full max-w-sm lg:block">
            <Foto
              nombre="foto-ceviche-vertical"
              alt="Ceviche de pescado con camote y choclo"
              sizes="384px"
              className="aspect-[4/5] h-auto w-full rounded-3xl border border-linea object-cover shadow-2xl shadow-black/60"
            />
          </div>
        </div>
      </section>

      <section className="contenedor py-14 md:py-20">
        <div className="text-center">
          <p className="antetitulo">En 3 pasos</p>
          <h2 className="titulo-lg mt-3">Cómo ordenar</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-suave md:text-base">
            Sigue estos pasos sencillos para disfrutar de nuestros sabores en casa.
          </p>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {PASOS.map((p, i) => (
            <li key={p.titulo} className="overflow-hidden rounded-2xl border border-linea bg-panel">
              <Foto nombre={p.foto} alt={p.alt} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[16/10] h-auto w-full object-cover" />
              <div className="p-6">
                <span className="grid size-9 place-items-center rounded-full bg-oro font-serif text-lg text-black">{i + 1}</span>
                <h3 className="mt-4 font-serif text-xl">{p.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-suave">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/#menu" className="boton boton-oro">
            Ver el menú
          </Link>
          <a href={enlaceWhatsApp("Hola, quiero hacer un pedido")} target="_blank" rel="noopener" className="boton boton-borde">
            <IconoWhatsApp className="size-4" /> Pedir por WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
