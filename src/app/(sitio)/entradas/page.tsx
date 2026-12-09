import PaginaMenu from "@/components/sitio/PaginaMenu";
import { metadatos } from "@/lib/sitio";

export const dynamic = "force-dynamic";
export const metadata = metadatos("/entradas", "Entradas | El Rey Peruano");

export default function Pagina() {
  return <PaginaMenu slug="entradas" />;
}
