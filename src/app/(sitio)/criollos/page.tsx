import PaginaClonada, { metadataDe } from "@/components/PaginaClonada";

export const dynamic = "force-dynamic";
export const metadata = metadataDe("criollos");

export default function Criollos() {
  return <PaginaClonada slug="criollos" />;
}
