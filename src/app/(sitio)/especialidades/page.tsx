import PaginaClonada, { metadataDe } from "@/components/PaginaClonada";

export const dynamic = "force-dynamic";
export const metadata = metadataDe("especialidades");

export default function Especialidades() {
  return <PaginaClonada slug="especialidades" />;
}
