import PaginaClonada, { metadataDe } from "@/components/PaginaClonada";

export const dynamic = "force-dynamic";
export const metadata = metadataDe("terminos-y-condiciones");

export default function TerminosYCondiciones() {
  return <PaginaClonada slug="terminos-y-condiciones" />;
}
