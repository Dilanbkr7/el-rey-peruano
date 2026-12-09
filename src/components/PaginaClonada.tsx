import type { Metadata } from "next";
import { paginas } from "@/content/paginas.generated";
import { aplicarPrecios, obtenerPrecios } from "@/lib/precios";
import SiteBehavior from "./SiteBehavior";

const SITIO = "https://elreyperuano.com";

export function metadataDe(slug: string): Metadata {
  const p = paginas[slug];
  return {
    title: p.title,
    description: p.description || undefined,
    alternates: { canonical: SITIO + p.ruta },
    openGraph: {
      title: p.title,
      description: p.description || undefined,
      url: SITIO + p.ruta,
      siteName: "El Rey Peruano",
      type: "website",
    },
  };
}

/**
 * Renderiza una página del sitio original tal cual (mismo HTML y CSS que
 * Hostinger Builder), con los precios leídos de Supabase en cada visita.
 */
export default async function PaginaClonada({ slug }: { slug: string }) {
  const pagina = paginas[slug];
  const precios = await obtenerPrecios();
  const html = aplicarPrecios(pagina.html, precios);
  return (
    <>
      {pagina.jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: pagina.jsonLd }} />
      )}
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />
      <SiteBehavior />
    </>
  );
}
