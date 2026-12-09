// Imagen optimizada (AVIF con respaldo WebP) con srcset: el navegador descarga
// solo el tamaño que necesita según la pantalla (móvil o computadora).
import { IMAGENES } from "@/lib/imagenes";

type Props = {
  nombre: string;
  alt: string;
  sizes: string;
  className?: string;
  prioridad?: boolean;
};

export default function Foto({ nombre, alt, sizes, className, prioridad }: Props) {
  const img = IMAGENES[nombre];
  if (!img) throw new Error(`Imagen desconocida: ${nombre}`);
  const set = (ext: string) => img.anchos.map((w) => `/img/${nombre}-${w}.${ext} ${w}w`).join(", ");
  const medio = img.anchos[Math.min(1, img.anchos.length - 1)];
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`/img/${nombre}-${medio}.webp`}
        alt={alt}
        width={img.ancho}
        height={img.alto}
        className={className}
        loading={prioridad ? "eager" : "lazy"}
        fetchPriority={prioridad ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}
