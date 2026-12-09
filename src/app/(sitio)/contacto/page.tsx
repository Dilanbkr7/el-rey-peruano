import PaginaClonada, { metadataDe } from "@/components/PaginaClonada";

export const dynamic = "force-dynamic";
export const metadata = metadataDe("contacto");

export default function Contacto() {
  return <PaginaClonada slug="contacto" />;
}
