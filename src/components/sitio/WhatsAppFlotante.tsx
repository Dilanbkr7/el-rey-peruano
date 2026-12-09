import { enlaceWhatsApp } from "@/lib/sitio";
import { IconoWhatsApp } from "./Iconos";

/** Botón de pedido siempre visible en móvil y tablet (en computadora está en el encabezado). */
export default function WhatsAppFlotante() {
  return (
    <a
      href={enlaceWhatsApp("Hola, quiero hacer un pedido")}
      target="_blank"
      rel="noopener"
      aria-label="Pedir por WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-black shadow-lg shadow-black/50 lg:hidden"
    >
      <IconoWhatsApp className="size-7" />
    </a>
  );
}
