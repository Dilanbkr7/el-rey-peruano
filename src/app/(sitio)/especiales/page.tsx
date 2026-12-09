import PaginaClonada, { metadataDe } from "@/components/PaginaClonada";

export const dynamic = "force-dynamic";
export const metadata = metadataDe("especiales");

export default function Especiales() {
  return <PaginaClonada slug="especiales" />;
}
