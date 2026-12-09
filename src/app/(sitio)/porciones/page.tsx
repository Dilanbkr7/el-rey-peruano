import PaginaClonada, { metadataDe } from "@/components/PaginaClonada";

export const dynamic = "force-dynamic";
export const metadata = metadataDe("porciones");

export default function Porciones() {
  return <PaginaClonada slug="porciones" />;
}
