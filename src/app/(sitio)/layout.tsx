// Layout de la página pública (rediseño responsive con Tailwind).
import type { Metadata, Viewport } from "next";
import "./estilos.css";
import Encabezado from "@/components/sitio/Encabezado";
import PieDePagina from "@/components/sitio/PieDePagina";
import WhatsAppFlotante from "@/components/sitio/WhatsAppFlotante";
import Suspendido from "@/components/sitio/Suspendido";
import { SITIO } from "@/lib/sitio";

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: "El Rey Peruano",
  icons: { icon: "/img/logo-96.webp", apple: "/img/logo-192.webp" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "El Rey Peruano",
  url: SITIO,
  servesCuisine: "Peruana",
  telephone: "+593997762634",
  email: "restauranteelreyperuano@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Tomas de Berlanga E6 _88",
    addressLocality: "Quito",
    postalCode: "170501",
    addressCountry: "EC",
  },
  sameAs: [
    "https://www.facebook.com/profile.php?id=100063753810609",
    "https://www.tiktok.com/@restauranteelreyperuano",
  ],
};

// Interruptor de suspensión: en Cloudflare → Worker → Settings → Variables,
// SITIO_SUSPENDIDO = si  (bórrala o pon "no" para reactivar). No hace falta volver a desplegar.
const suspendido = () => process.env.SITIO_SUSPENDIDO?.trim().toLowerCase() === "si";

export default function SitioLayout({ children }: { children: React.ReactNode }) {
  if (suspendido()) {
    return (
      <html lang="es">
        <body className="min-h-dvh">
          <Suspendido />
        </body>
      </html>
    );
  }
  return (
    <html lang="es">
      <body className="min-h-dvh">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded focus:bg-oro focus:px-4 focus:py-2 focus:text-black">
          Saltar al contenido
        </a>
        <Encabezado />
        <main id="contenido">{children}</main>
        <PieDePagina />
        <WhatsAppFlotante />
      </body>
    </html>
  );
}
