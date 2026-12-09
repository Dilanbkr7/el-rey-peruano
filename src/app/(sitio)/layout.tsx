// Layout de la página pública: usa EXCLUSIVAMENTE el CSS original de Hostinger Builder
// (sin Tailwind), para que el diseño quede idéntico.
import type { Metadata, Viewport } from "next";
import "./fuentes.css";
import "./zyro-raiz.css";
import "./sitio.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://elreyperuano.com"),
  title: "El Rey Peruano",
  // El sitio original no tiene favicon (usa uno vacío); se mantiene igual.
  icons: { icon: "data:;base64,iVBORw0KGgo=" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function SitioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        {/* CSS original de Hostinger Builder, servido tal cual (sin reprocesar) */}
        <link rel="stylesheet" href="/css/zyro-1.css" precedence="zyro" />
        <link rel="stylesheet" href="/css/zyro-2.css" precedence="zyro" />
      </head>
      <body>
        <noscript>
          <style>{`[data-animation-state]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
