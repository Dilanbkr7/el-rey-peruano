import Link from "next/link";
import { EMAIL, FACEBOOK, TELEFONO, TIKTOK, DIRECCION, HORARIO, NAVEGACION, CATEGORIAS, enlaceWhatsApp } from "@/lib/sitio";
import FormPromo from "./FormPromo";
import { IconoCorreo, IconoFacebook, IconoReloj, IconoTelefono, IconoTikTok, IconoUbicacion, IconoWhatsApp } from "./Iconos";

export default function PieDePagina() {
  return (
    <footer className="border-t border-linea bg-[#070707] pb-24 lg:pb-0">
      <div className="contenedor grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1fr_1.15fr_1.2fr_1.25fr] lg:gap-8">
        <div>
          <Link href="/" className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo-192.webp" alt="" width={64} height={64} className="size-16" loading="lazy" />
            <span className="font-serif text-2xl">
              El Rey <span className="text-oro">Peruano</span>
            </span>
          </Link>
          <p className="mt-5 text-sm text-suave">Síguenos en nuestras redes</p>
          <div className="mt-3 flex gap-3">
            <a href={FACEBOOK} target="_blank" rel="noopener" aria-label="Facebook" className="grid size-10 place-items-center rounded-full border border-linea text-crema hover:border-oro hover:text-oro">
              <IconoFacebook className="size-4" />
            </a>
            <a href={TIKTOK} target="_blank" rel="noopener" aria-label="TikTok" className="grid size-10 place-items-center rounded-full border border-linea text-crema hover:border-oro hover:text-oro">
              <IconoTikTok className="size-4" />
            </a>
            <a href={enlaceWhatsApp()} target="_blank" rel="noopener" aria-label="WhatsApp" className="grid size-10 place-items-center rounded-full border border-linea text-crema hover:border-oro hover:text-oro">
              <IconoWhatsApp className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="antetitulo">Menú</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm whitespace-nowrap text-crema/85">
            {CATEGORIAS.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}`} className="hover:text-oro-claro">
                  {c.nombre}
                </Link>
              </li>
            ))}
            {NAVEGACION.slice(1).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-oro-claro">
                  {n.texto}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="antetitulo">Contacto</h2>
          <ul className="mt-4 space-y-3 text-sm text-crema/85">
            <li>
              <a href={`tel:${TELEFONO}`} className="flex items-center gap-3 hover:text-oro-claro">
                <IconoTelefono className="size-4 shrink-0 text-oro" /> {TELEFONO}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 break-all hover:text-oro-claro">
                <IconoCorreo className="size-4 shrink-0 text-oro" /> {EMAIL}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <IconoUbicacion className="mt-0.5 size-4 shrink-0 text-oro" /> {DIRECCION}
            </li>
            <li className="flex items-center gap-3">
              <IconoReloj className="size-4 shrink-0 text-oro" /> {HORARIO}
            </li>
          </ul>
        </div>

        <div>
          <h2 className="antetitulo">Accede a nuestras promociones</h2>
          <div className="mt-4">
            <FormPromo />
          </div>
        </div>
      </div>
      <div className="border-t border-linea">
        <div className="contenedor flex flex-col items-center justify-between gap-2 py-5 text-xs text-suave sm:flex-row">
          <p>© 2026. Todos los derechos reservados.</p>
          <Link href="/terminos-y-condiciones" className="hover:text-oro-claro">
            Términos y condiciones
          </Link>
        </div>
      </div>
    </footer>
  );
}
