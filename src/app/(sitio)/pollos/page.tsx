import PaginaClonada, { metadataDe } from "@/components/PaginaClonada";

export const dynamic = "force-dynamic";
export const metadata = metadataDe("pollos");

export default function Pollos() {
  return <PaginaClonada slug="pollos" />;
}
