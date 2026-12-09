import BandaTitulo from "@/components/sitio/BandaTitulo";
import Foto from "@/components/sitio/Foto";
import { IconoReloj, IconoUbicacion, IconoWhatsApp } from "@/components/sitio/Iconos";
import { DIRECCION, HORARIO, MAPA_EMBED, MAPA_LINK, enlaceWhatsApp, metadatos } from "@/lib/sitio";

export const dynamic = "force-dynamic";
export const metadata = metadatos(
  "/ubicaciones",
  "Sucursales de Mar y Brasas en tu ciudad | El Rey Peruano",
  "Encuentra nuestras ubicaciones para disfrutar del mejor ceviche y pollo asado. Ordena fácil y paga al recibir. ¡Calidez y sabor cerca de ti!"
);

const GALERIA = [
  ["galeria-1", "Pollos al cilindro dorándose sobre las brasas"],
  ["galeria-2", "Chicharrón de pescado con salsa criolla"],
  ["galeria-3", "Porción de yuca frita"],
  ["galeria-4", "Nuestro chef presentando el ceviche de mero"],
  ["galeria-5", "Ceviches y mariscos servidos en la mesa"],
  ["galeria-6", "Nuestro chef con platos recién servidos en el restaurante"],
];

export default function Ubicaciones() {
  return (
    <>
      <BandaTitulo
        fondo="marco-especiales"
        antetitulo="Ubicaciones"
        titulo="Nuestras Sucursales"
        subtitulo="Encuentra nuestras ubicaciones para disfrutar del mejor ceviche y pollo asado cerca de ti."
      />

      <section className="contenedor grid gap-6 py-12 md:py-16 lg:grid-cols-[.8fr_1.2fr] lg:gap-8">
        <div className="flex flex-col justify-center rounded-2xl border border-linea bg-panel p-6 md:p-8">
          <p className="antetitulo">Sucursal</p>
          <h2 className="titulo-lg mt-2">Norte de Quito</h2>
          <ul className="mt-6 space-y-5 text-sm">
            <li className="flex gap-4">
              <IconoUbicacion className="mt-0.5 size-5 shrink-0 text-oro" />
              <div>
                <p className="font-semibold text-crema">Dirección</p>
                <p className="mt-1 text-suave">{DIRECCION}</p>
              </div>
            </li>
            <li className="flex gap-4">
              <IconoReloj className="mt-0.5 size-5 shrink-0 text-oro" />
              <div>
                <p className="font-semibold text-crema">Horario</p>
                <p className="mt-1 text-suave">{HORARIO}</p>
              </div>
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={MAPA_LINK} target="_blank" rel="noopener" className="boton boton-oro">
              Cómo llegar
            </a>
            <a href={enlaceWhatsApp("Hola, quiero hacer un pedido")} target="_blank" rel="noopener" className="boton boton-borde">
              <IconoWhatsApp className="size-4" /> WhatsApp
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-linea bg-panel">
          <iframe
            src={MAPA_EMBED}
            title="Mapa: Restaurante El Rey Peruano, Norte de Quito"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-80 w-full border-0 md:h-[26rem]"
          />
        </div>
      </section>

      <section className="contenedor pb-14 md:pb-20">
        <div className="text-center">
          <p className="antetitulo">Galería</p>
          <h2 className="titulo-lg mt-3 text-balance">Sabores y momentos únicos en “El Rey Peruano”</h2>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {GALERIA.map(([n, alt]) => (
            <li key={n} className="overflow-hidden rounded-2xl border border-linea">
              <Foto nombre={n} alt={alt} sizes="(min-width: 768px) 33vw, 50vw" className="aspect-square h-auto w-full object-cover transition-transform duration-500 hover:scale-105" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
