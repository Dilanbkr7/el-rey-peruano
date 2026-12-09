import Foto from "./Foto";

/** Cabecera de cada página: foto de fondo, título y subtítulo, con altura moderada. */
export default function BandaTitulo({
  fondo,
  antetitulo,
  titulo,
  subtitulo,
  children,
}: {
  fondo: string;
  antetitulo?: string;
  titulo: string;
  subtitulo?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-linea">
      <Foto nombre={fondo} alt="" sizes="100vw" prioridad className="absolute inset-0 -z-10 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,.35),rgba(0,0,0,.75))]" />
      <div className="contenedor flex min-h-56 flex-col items-center justify-center py-14 text-center md:min-h-72 md:py-16">
        {antetitulo && <p className="antetitulo">{antetitulo}</p>}
        <h1 className="titulo-xl mt-3 text-balance text-crema drop-shadow-[0_2px_12px_rgba(0,0,0,.8)]">{titulo}</h1>
        {subtitulo && <p className="mt-4 max-w-xl text-pretty text-sm text-crema/85 md:text-base">{subtitulo}</p>}
        {children}
      </div>
    </section>
  );
}
