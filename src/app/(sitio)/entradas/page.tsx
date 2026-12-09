import PaginaClonada, { metadataDe } from "@/components/PaginaClonada";

export const dynamic = "force-dynamic";
export const metadata = metadataDe("entradas");

export default function Entradas() {
  return <PaginaClonada slug="entradas" />;
}
