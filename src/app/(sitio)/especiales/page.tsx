import PaginaMenu from "@/components/sitio/PaginaMenu";
import { metadatos } from "@/lib/sitio";

export const dynamic = "force-dynamic";
export const metadata = metadatos("/especiales", "Especiales | El Rey Peruano");

export default function Pagina() {
  return <PaginaMenu slug="especiales" />;
}
