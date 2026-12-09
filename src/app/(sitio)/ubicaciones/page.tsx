import PaginaClonada, { metadataDe } from "@/components/PaginaClonada";

export const dynamic = "force-dynamic";
export const metadata = metadataDe("ubicaciones");

export default function Ubicaciones() {
  return <PaginaClonada slug="ubicaciones" />;
}
