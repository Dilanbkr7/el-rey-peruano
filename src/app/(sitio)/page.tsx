import PaginaClonada, { metadataDe } from "@/components/PaginaClonada";

export const dynamic = "force-dynamic";
export const metadata = metadataDe("inicio");

export default function Inicio() {
  return <PaginaClonada slug="inicio" />;
}
