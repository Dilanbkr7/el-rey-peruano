import PaginaClonada, { metadataDe } from "@/components/PaginaClonada";

export const dynamic = "force-dynamic";
export const metadata = metadataDe("bebidas");

export default function Bebidas() {
  return <PaginaClonada slug="bebidas" />;
}
