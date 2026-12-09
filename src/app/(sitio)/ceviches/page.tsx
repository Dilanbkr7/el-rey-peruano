import PaginaClonada, { metadataDe } from "@/components/PaginaClonada";

export const dynamic = "force-dynamic";
export const metadata = metadataDe("ceviches");

export default function Ceviches() {
  return <PaginaClonada slug="ceviches" />;
}
