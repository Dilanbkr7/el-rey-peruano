// Datos fijos del restaurante y de las categorías del menú (textos del sitio original).
import type { Metadata } from "next";

export const SITIO = "https://elreyperuano.com";
export const NOMBRE = "El Rey Peruano";
export const WHATSAPP = "593997762634";
export const TELEFONO = "0997762634";
export const EMAIL = "restauranteelreyperuano@gmail.com";
export const FACEBOOK = "https://www.facebook.com/profile.php?id=100063753810609";
export const TIKTOK = "https://www.tiktok.com/@restauranteelreyperuano";
export const DIRECCION = "Av. Tomas de Berlanga E6 _88, Quito 170501";
export const HORARIO = "10am - 8pm";
export const MAPA_EMBED =
  "https://maps.google.com/maps?q=Restaurante%20El%20Rey%20Peruano,%20Av.%20Tom%C3%A1s%20de%20Berlanga%20E6%20_88,%20Quito%20170501&t=m&z=15&ie=UTF8&output=embed";
export const MAPA_LINK =
  "https://www.google.com/maps/search/?api=1&query=Restaurante%20El%20Rey%20Peruano%2C%20Av.%20Tom%C3%A1s%20de%20Berlanga%20E6%20_88%2C%20Quito";

export const enlaceWhatsApp = (texto?: string) =>
  `https://wa.me/${WHATSAPP}${texto ? `?text=${encodeURIComponent(texto)}` : ""}`;

export const NAVEGACION = [
  { href: "/", texto: "Inicio" },
  { href: "/como-ordenar", texto: "Cómo ordenar" },
  { href: "/ubicaciones", texto: "Ubicaciones" },
  { href: "/contacto", texto: "Contacto" },
];

export type Categoria = {
  slug: string;
  nombre: string; // texto corto (tarjetas, chips)
  titulo: string; // título de la página del menú
  marco: string; // imagen de fondo (public/img)
  grupos?: { titulo: string; ids: string[] }[];
};

export const CATEGORIAS: Categoria[] = [
  { slug: "ceviches", nombre: "Ceviches", titulo: "Ceviches", marco: "marco-ceviches" },
  { slug: "pollos", nombre: "Pollos", titulo: "Pollos al cilindro", marco: "marco-pollos" },
  { slug: "criollos", nombre: "Criollos", titulo: "Platos criollos", marco: "marco-criollos" },
  { slug: "especiales", nombre: "Especiales", titulo: "Especiales", marco: "marco-especiales" },
  {
    slug: "especialidades",
    nombre: "Especialidades",
    titulo: "Especialidades",
    marco: "marco-especialidades",
  },
  { slug: "entradas", nombre: "Entradas", titulo: "Entradas", marco: "marco-entradas" },
  {
    slug: "bebidas",
    nombre: "Bebidas",
    titulo: "Bebidas",
    marco: "marco-bebidas",
    grupos: [
      { titulo: "Jarras", ids: ["jarra-de-chicha-morada", "jarra-de-limonada", "jarra-de-maracuya"] },
      { titulo: "Gaseosas", ids: ["inca-cola-peruana", "gaseosas-personales"] },
      {
        titulo: "Cervezas",
        ids: ["pilsener-litro", "club-litro", "cusquena-negra", "cusquena-de-trigo", "cusquena-dorada", "cristal", "pilsen-callao"],
      },
      { titulo: "Agua", ids: ["agua"] },
      { titulo: "Batidos", ids: ["batido-de-mora", "batido-de-fresa", "batido-de-guanabana"] },
    ],
  },
  { slug: "porciones", nombre: "Porciones", titulo: "Porciones", marco: "marco-porciones" },
];

export const categoria = (slug: string) => CATEGORIAS.find((c) => c.slug === slug)!;

/** Metadatos de cada página (títulos y descripciones del sitio original). */
export function metadatos(ruta: string, title: string, description?: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: SITIO + ruta },
    openGraph: {
      title,
      description,
      url: SITIO + ruta,
      siteName: NOMBRE,
      type: "website",
      locale: "es_EC",
      images: [{ url: "/img/foto-ceviche-1280.webp", width: 1280, height: 853 }],
    },
  };
}
