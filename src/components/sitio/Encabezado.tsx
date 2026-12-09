"use client";
// Encabezado fijo: barra de promoción, logo, menú y botón de WhatsApp.
// En móvil el menú se abre con el botón de hamburguesa.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAVEGACION, enlaceWhatsApp } from "@/lib/sitio";
import { IconoWhatsApp } from "./Iconos";

export default function Encabezado() {
  const ruta = usePathname();
  // El menú queda "abierto en esta ruta": al navegar a otra página se cierra solo.
  const [abiertoEn, setAbiertoEn] = useState<string | null>(null);
  const abierto = abiertoEn === ruta;
  const setAbierto = (v: boolean) => setAbiertoEn(v ? ruta : null);

  useEffect(() => {
    document.documentElement.style.overflow = abierto ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [abierto]); // eslint-disable-line react-hooks/exhaustive-deps

  const activo = (href: string) => (href === "/" ? ruta === "/" : ruta.startsWith(href));

  return (
    <header className="sticky top-0 z-50">
      <Link
        href="/ceviches"
        className="block bg-oro py-1.5 text-center leading-4 text-[0.7rem] font-semibold tracking-[0.18em] text-black uppercase hover:bg-oro-claro sm:text-xs sm:leading-4"
      >
        Descuentos especiales en ceviches hoy
      </Link>
      <div className="border-b border-linea bg-fondo/90 backdrop-blur-md">
        <nav className="contenedor flex h-16 items-center justify-between gap-4 md:h-[4.5rem]" aria-label="Principal">
          <Link href="/" className="flex items-center gap-3" aria-label="El Rey Peruano, inicio">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo-96.webp" srcSet="/img/logo-192.webp 2x" alt="" width={48} height={48} className="size-11 md:size-12" />
            <span className="font-serif text-lg leading-none tracking-wide text-crema md:text-xl">
              El Rey <span className="text-oro">Peruano</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAVEGACION.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={activo(n.href) ? "page" : undefined}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors hover:text-oro-claro ${
                    activo(n.href)
                      ? "text-oro after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:bg-oro"
                      : "text-crema/85"
                  }`}
                >
                  {n.texto}
                </Link>
              </li>
            ))}
            <li className="ml-3">
              <a href={enlaceWhatsApp("Hola, quiero hacer un pedido")} target="_blank" rel="noopener" className="boton boton-oro py-2.5">
                <IconoWhatsApp className="size-4" /> Pedir ahora
              </a>
            </li>
          </ul>

          <button
            type="button"
            className="-mr-2 grid size-11 place-items-center rounded-full text-crema lg:hidden"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            onClick={() => setAbierto(!abierto)}
          >
            <span className="relative block h-3.5 w-6">
              <span className={`absolute left-0 h-0.5 w-6 bg-current transition-all ${abierto ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute top-1.5 left-0 h-0.5 w-6 bg-current transition-opacity ${abierto ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-6 bg-current transition-all ${abierto ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </nav>
      </div>

      <div
        id="menu-movil"
        hidden={!abierto}
        className="fixed inset-x-0 top-[calc(1.75rem+4rem)] bottom-0 overflow-y-auto border-t border-linea bg-fondo/98 backdrop-blur-md lg:hidden"
      >
        <ul className="contenedor flex flex-col py-6">
          {NAVEGACION.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={activo(n.href) ? "page" : undefined}
                className={`flex items-center justify-between border-b border-linea py-4 font-serif text-2xl ${
                  activo(n.href) ? "text-oro" : "text-crema"
                }`}
              >
                {n.texto}
              </Link>
            </li>
          ))}
          <li className="pt-8">
            <a
              href={enlaceWhatsApp("Hola, quiero hacer un pedido")}
              target="_blank"
              rel="noopener"
              className="boton boton-oro w-full py-4 text-base"
            >
              <IconoWhatsApp className="size-5" /> Pedir por WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
