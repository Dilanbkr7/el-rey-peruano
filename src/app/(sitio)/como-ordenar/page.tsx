import PaginaClonada, { metadataDe } from "@/components/PaginaClonada";

export const dynamic = "force-dynamic";
export const metadata = metadataDe("como-ordenar");

export default function ComoOrdenar() {
  return <PaginaClonada slug="como-ordenar" />;
}
