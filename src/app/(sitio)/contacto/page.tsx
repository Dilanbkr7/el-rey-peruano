import BandaTitulo from "@/components/sitio/BandaTitulo";
import FormPedido from "@/components/sitio/FormPedido";
import { IconoCorreo, IconoFacebook, IconoTelefono, IconoTikTok, IconoWhatsApp } from "@/components/sitio/Iconos";
import { EMAIL, FACEBOOK, TELEFONO, TIKTOK, enlaceWhatsApp, metadatos } from "@/lib/sitio";

export const dynamic = "force-dynamic";
export const metadata = metadatos(
  "/contacto",
  "Contacto mar y brasas - pedidos y consultas | El Rey Peruano",
  "Comunícate con mar y brasas para hacer tu pedido de ceviche, pollo asado o bebidas. Atención rápida vía WhatsApp y teléfono."
);

const tarjeta = "flex items-center gap-4 rounded-2xl border border-linea bg-panel p-5 transition-colors hover:border-oro/60";

export default function Contacto() {
  return (
    <>
      <BandaTitulo
        fondo="marco-contacto"
        antetitulo="Contacto"
        titulo="Contáctanos aquí"
        subtitulo="¿Tienes dudas o quieres hacer un pedido? Escríbenos o llámanos, siempre estamos listos para atenderte."
      />
      <section className="contenedor grid gap-6 py-12 md:py-16 lg:grid-cols-2 lg:gap-10">
        <div className="space-y-3">
          <a href={enlaceWhatsApp("Hola, quiero hacer un pedido")} target="_blank" rel="noopener" className={tarjeta}>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-whatsapp/15 text-whatsapp">
              <IconoWhatsApp className="size-6" />
            </span>
            <span>
              <span className="block text-xs font-semibold tracking-wide text-suave uppercase">WhatsApp</span>
              <span className="mt-0.5 block text-lg text-crema">+593 997762634</span>
            </span>
          </a>
          <a href={`tel:${TELEFONO}`} className={tarjeta}>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-oro/15 text-oro">
              <IconoTelefono className="size-6" />
            </span>
            <span>
              <span className="block text-xs font-semibold tracking-wide text-suave uppercase">Teléfono</span>
              <span className="mt-0.5 block text-lg text-crema">{TELEFONO}</span>
            </span>
          </a>
          <a href={`mailto:${EMAIL}`} className={tarjeta}>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-oro/15 text-oro">
              <IconoCorreo className="size-6" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold tracking-wide text-suave uppercase">Email</span>
              <span className="mt-0.5 block text-[0.8rem] [overflow-wrap:anywhere] text-crema sm:text-base">{EMAIL}</span>
            </span>
          </a>
          <div className="flex gap-3 pt-3">
            <a href={FACEBOOK} target="_blank" rel="noopener" className="boton boton-borde flex-1">
              <IconoFacebook className="size-4" /> Facebook
            </a>
            <a href={TIKTOK} target="_blank" rel="noopener" className="boton boton-borde flex-1">
              <IconoTikTok className="size-4" /> TikTok
            </a>
          </div>
        </div>
        <div className="rounded-2xl border border-linea bg-panel p-6 md:p-8">
          <h2 className="font-serif text-2xl">Haz tu pedido</h2>
          <p className="mt-1 mb-6 text-sm text-suave">Completa tus datos y te atendemos por WhatsApp.</p>
          <FormPedido />
        </div>
      </section>
    </>
  );
}
