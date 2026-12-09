// Convierte las instantáneas del sitio original (Hostinger Builder / Zyro) en
// contenido para Next.js. Se ejecuta UNA vez (o cuando quieras volver a clonar).
//
//   node scripts/clonar/convertir.mjs
//
// Entrada:  scripts/clonar/snapshots/*.html   (DOM renderizado de cada página)
// Salida:   src/content/paginas.generated.ts  (HTML de cada página, con marcas de precio)
//           src/content/productos.generated.json (catálogo y precios originales)
//           scripts/clonar/imagenes.json       (qué variantes genera optimize-images.mjs)
//           supabase/seed.sql                  (productos y precios iniciales)
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const SNAP = path.join(ROOT, "scripts/clonar/snapshots");

// slug de la página -> ruta pública
const PAGINAS = {
  inicio: "/",
  "como-ordenar": "/como-ordenar",
  ubicaciones: "/ubicaciones",
  contacto: "/contacto",
  ceviches: "/ceviches",
  pollos: "/pollos",
  criollos: "/criollos",
  especiales: "/especiales",
  especialidades: "/especialidades",
  entradas: "/entradas",
  bebidas: "/bebidas",
  porciones: "/porciones",
  "terminos-y-condiciones": "/terminos-y-condiciones",
};

// Nombre visible de cada categoría (en el panel)
const CATEGORIAS = {
  ceviches: "Ceviches",
  pollos: "Pollos al cilindro",
  criollos: "Platos criollos",
  especiales: "Especiales",
  especialidades: "Especialidades",
  entradas: "Entradas",
  bebidas: "Bebidas",
  porciones: "Porciones",
};

const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
const texto = (h) => decode(h.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const slugify = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/1\/4/g, "cuarto")
    .replace(/1\/8/g, "octavo")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const imagenes = new Map(); // archivo original -> { widths:Set, crops:Set("wxh") }
const productos = [];
const idsUsados = new Set();
const PRECIO_RE = /\$\s?(\d+(?:[.,]\d{1,2})?)/;

function registrarImagen(archivo, w, h) {
  if (!imagenes.has(archivo)) imagenes.set(archivo, { widths: new Set(), crops: new Set() });
  const e = imagenes.get(archivo);
  if (h) e.crops.add(`${w}x${h}`);
  else e.widths.add(w);
}

// Convierte una URL de assets.zyrosite.com en {archivo, w, h}
function parseZyro(url) {
  const m = url.match(/assets\.zyrosite\.com\/(?:cdn-cgi\/image\/([^/]*)\/)?[^/]+\/([^?"'\s]+)/);
  if (!m) return null;
  const opts = Object.fromEntries((m[1] || "").split(",").filter(Boolean).map((kv) => kv.split("=")));
  return { archivo: decodeURIComponent(m[2]), w: opts.w ? +opts.w : null, h: opts.h ? +opts.h : null };
}

const base = (archivo) => archivo.replace(/\.[a-z0-9]+$/i, "");
const carpeta = (w) => (w <= 768 ? "mobile" : "desktop");
const local = (archivo, w, ext, h) =>
  `/images/${carpeta(w)}/${base(archivo)}-${w}${h ? "x" + h : ""}.${ext}`;

// Reescribe un <img> de Zyro a <picture> con AVIF + WebP locales
function reescribirImg(tag, eager) {
  const src = (tag.match(/\ssrc="([^"]*)"/) || [])[1];
  if (!src || !src.includes("assets.zyrosite.com")) return tag;
  const p = parseZyro(decode(src));
  if (!p) return tag;
  const srcsetAttr = (tag.match(/\ssrcset="([^"]*)"/) || [])[1];
  let widths = [];
  if (srcsetAttr) {
    for (const parte of decode(srcsetAttr).split(/,(?=\s*https?:)/)) {
      const q = parseZyro(parte.trim().split(/\s+/)[0]);
      if (q?.w) widths.push(q.w);
    }
  }
  if (p.w) widths.push(p.w);
  widths = [...new Set(widths)].sort((a, b) => a - b);
  let nuevo = tag.replace(/\s(src|srcset)="[^"]*"/g, "");
  if (p.h) {
    // recorte fijo (w x h), igual que el CDN original
    registrarImagen(p.archivo, p.w, p.h);
    const webp = local(p.archivo, p.w, "webp", p.h);
    const avif = local(p.archivo, p.w, "avif", p.h);
    nuevo = nuevo.replace(/^<img/, `<img src="${webp}"`);
    nuevo = conCarga(nuevo, eager);
    return `<picture style="display:contents"><source type="image/avif" srcset="${avif}">${nuevo}</picture>`;
  }
  if (srcsetAttr) {
    // Variantes móvil (<=768) y desktop (>768), y una 1920 para pantallas grandes
    const set = new Set(widths.filter((w) => w >= 360));
    set.add(480);
    set.add(768);
    set.add(1280);
    set.add(1920);
    widths = [...set].sort((a, b) => a - b);
  }
  widths.forEach((w) => registrarImagen(p.archivo, w));
  const max = widths[widths.length - 1];
  const fallbackW = srcsetAttr ? Math.min(1280, max) : p.w || max;
  const ss = (ext) => widths.map((w) => `${local(p.archivo, w, ext)} ${w}w`).join(", ");
  if (srcsetAttr) {
    nuevo = nuevo.replace(/^<img/, `<img src="${local(p.archivo, fallbackW, "webp")}" srcset="${ss("webp")}"`);
    nuevo = conCarga(nuevo, eager);
    const sizes = (tag.match(/\ssizes="([^"]*)"/) || [])[1];
    return `<picture style="display:contents"><source type="image/avif" srcset="${ss("avif")}"${sizes ? ` sizes="${sizes}"` : ""}>${nuevo}</picture>`;
  }
  nuevo = nuevo.replace(/^<img/, `<img src="${local(p.archivo, fallbackW, "webp")}"`);
  nuevo = conCarga(nuevo, eager);
  return `<picture style="display:contents"><source type="image/avif" srcset="${local(p.archivo, fallbackW, "avif")}">${nuevo}</picture>`;
}

function conCarga(tag, eager) {
  tag = tag.replace(/\s(loading|decoding|fetchpriority)="[^"]*"/g, "");
  return tag.replace(/^<img/, eager ? `<img decoding="async"` : `<img loading="lazy" decoding="async"`);
}

const salida = {};
for (const [slug, ruta] of Object.entries(PAGINAS)) {
  const raw = fs.readFileSync(path.join(SNAP, `${slug}.html`), "utf8");
  const head = raw.slice(0, raw.indexOf("</head>"));
  const meta = (re) => decode((head.match(re) || [])[1] || "");
  const title = meta(/<title>([^<]*)<\/title>/);
  const description = meta(/<meta name="description" content="([^"]*)"/);
  const jsonLd = (head.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1] || "";

  let html = raw.slice(raw.indexOf("<main"), raw.indexOf("</main>") + 7);

  // 1) limpieza: scripts, comentarios de Vue, atributos de QA
  html = html
    .replace(/<script\b[\s\S]*?<\/script>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\sdata-qa="[^"]*"/g, "")
    .replace(/\s(is-in-preview-mode|is-preview-mobile-view|backgroundcolorcontrast)="[^"]*"/g, "");

  // 2) bloques "embed": el iframe de Zyro se sustituye por su contenido (más ligero)
  html = html.replace(/<iframe([^>]*?)class="grid-embed__iframe"([^>]*?)srcdoc="([^"]*)"[^>]*><\/iframe>/g, (_, a, b, srcdoc) => {
    let doc = decode(srcdoc);
    doc = doc.replace(/<script\b[\s\S]*?<\/script>/g, "");
    const body = (doc.match(/<body>([\s\S]*?)(<\/body>|$)/) || [])[1] || "";
    return `<div class="grid-embed__inline">${body.trim()}</div>`;
  });
  html = html.replace(/<iframe(?![^>]*loading=)/g, '<iframe loading="lazy"');

  // 3) animaciones: se activan de nuevo al hacer scroll (ver SiteBehavior.tsx)
  //    (los elementos de la versión móvil nunca se activaron al capturar en desktop,
  //    así que todos se normalizan a "idle" y sin la clase "loaded")
  html = html.replace(/\sdata-animation-state="[^"]*"/g, "");
  html = html.replace(/<([a-z]+)\b([^>]*?\sdata-animation-role="[^"]*"[^>]*)>/g, (m, tag, attrs) => {
    attrs = attrs.replace(/class="([^"]*)"/, (c, cls) => `class="${cls.split(/\s+/).filter((x) => x !== "loaded").join(" ")}"`);
    return `<${tag}${attrs} data-animation-state="idle">`;
  });
  html = html.replace(/<([a-z]+)\b([^>]*?class="[^"]*\btransition\b(?!-)[^"]*"[^>]*)>/g, (m, tag, attrs) =>
    /data-animation-state=/.test(attrs) ? m : `<${tag}${attrs} data-animation-state="idle">`
  );

  // 4) imágenes del CDN de Hostinger -> /images/{mobile,desktop}/*.avif|webp
  //    las del primer bloque (cabecera y portada) se cargan sin "lazy"
  const primerBloque = html.indexOf("</section>");
  html = html.replace(/<img\b[^>]*>/g, (tag, offset) => reescribirImg(tag, offset < primerBloque));
  // imágenes dentro de los embeds (ya sin iframe)
  // (los embeds pueden quedar fuera del primer bloque => lazy)

  // 5) precios -> marcas {{precio:id}}
  const categoria = CATEGORIAS[slug] ? slug : null;
  if (categoria) {
    let orden = 0;
    let ultimoNombre = null;
    // recorremos los <strong> (nombre) y los textos con $ en orden
    html = html.replace(/<(h[1-6]|p)\b([^>]*)>([\s\S]*?)<\/\1>/g, (bloque, tag, attrs, inner) => {
      if (!/\$|<strong>/.test(inner)) return bloque;
      // Formato sin negritas (p. ej. Bebidas): "NOMBRE -------- descripción -------- $5.00"
      if (!/<strong>/.test(inner) && PRECIO_RE.test(inner)) {
        const mm = texto(inner).match(/^(.+?)\s*-{3,}/);
        if (mm) ultimoNombre = mm[1].trim();
      }
      const nuevoInner = inner.replace(/<strong>([\s\S]*?)<\/strong>|\$\s?\d+(?:[.,]\d{1,2})?/g, (m, strong) => {
        if (strong !== undefined) {
          const t = texto(strong);
          if (t && !t.includes("$") && /[A-ZÁÉÍÓÚÑ]{3}/.test(t)) {
            ultimoNombre = t;
            return m;
          }
          if (PRECIO_RE.test(t) && ultimoNombre) {
            return m.replace(/\$\s?\d+(?:[.,]\d{1,2})?/, (pm) => marca(pm));
          }
          return m;
        }
        return ultimoNombre ? marca(m) : m;
      });
      return `<${tag}${attrs}>${nuevoInner}</${tag}>`;

      function marca(textoPrecio) {
        const nombre = ultimoNombre;
        ultimoNombre = null;
        let id = slugify(nombre);
        if (idsUsados.has(id)) id = `${categoria}-${id}`;
        idsUsados.add(id);
        // descripción: texto entre guiones después del nombre
        const plano = texto(inner);
        const desde = plano.indexOf(nombre);
        const resto = desde >= 0 ? plano.slice(desde + nombre.length) : plano;
        const desc = (resto.match(/^\s*-+\s*([^$]*?)\s*-+/) || [])[1] || "";
        const precio = parseFloat((textoPrecio || plano.match(PRECIO_RE)?.[0] || "0").replace(/[^\d.,]/g, "").replace(",", "."));
        productos.push({ id, categoria, categoria_nombre: CATEGORIAS[categoria], nombre, descripcion: desc, precio, orden: ++orden });
        return `{{precio:${id}}}`;
      }
    });

    // Enlaces de WhatsApp "Hola quiero pedir X - ... - $9.50" -> precio dinámico
    html = html.replace(/href="(https:\/\/wa\.me\/[^"]*)"/g, (m, href) => {
      const txt = decodeURIComponent(decode(href).split("text=")[1] || "");
      const nombre = (txt.match(/pedir (?:el |la )?(.+?) - /) || [])[1];
      if (!nombre) return m;
      const prod = productos.find((p) => p.categoria === categoria && p.nombre.toUpperCase() === nombre.toUpperCase());
      if (!prod) return m;
      const precioWa = (txt.match(/\$\s?(\d+(?:\.\d{1,2})?)\s*$/) || [])[1];
      if (precioWa && +precioWa !== prod.precio)
        console.warn(`  ⚠ ${slug}: WhatsApp de "${prod.nombre}" decía $${precioWa} y el menú $${prod.precio.toFixed(2)} (se usará el precio del panel)`);
      if (!precioWa) return m;
      const nuevo = href.replace(/(\$|%24)\s?\d+(?:\.\d{1,2})?(?=$|&)/, `{{precio:${prod.id}}}`);
      return `href="${nuevo}"`;
    });
  }

  salida[slug] = { ruta, title, description, jsonLd, html };
  console.log(`${slug.padEnd(24)} ${(html.length / 1024).toFixed(0)} KB, precios: ${(html.match(/\{\{precio:/g) || []).length}`);
}

// --- escribir resultados ---
fs.mkdirSync(path.join(ROOT, "src/content"), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, "src/content/paginas.generated.ts"),
  "// ARCHIVO GENERADO por scripts/clonar/convertir.mjs. No editar a mano.\n" +
    "/* eslint-disable */\n" +
    "export type PaginaClonada = { ruta: string; title: string; description: string; jsonLd: string; html: string };\n" +
    `export const paginas: Record<string, PaginaClonada> = ${JSON.stringify(salida)};\n`
);
fs.writeFileSync(path.join(ROOT, "src/content/productos.generated.json"), JSON.stringify(productos, null, 2) + "\n");
fs.writeFileSync(
  path.join(ROOT, "scripts/clonar/imagenes.json"),
  JSON.stringify(
    Object.fromEntries([...imagenes].map(([k, v]) => [k, { widths: [...v.widths].sort((a, b) => a - b), crops: [...v.crops] }])),
    null,
    2
  ) + "\n"
);

const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
const seed =
  "-- Productos y precios iniciales (tomados de elreyperuano.com).\n" +
  "-- Generado por scripts/clonar/convertir.mjs. Ejecutar DESPUÉS de schema.sql.\n" +
  "insert into public.products (id, category, category_name, name, description, price, sort_order) values\n" +
  productos
    .map((p) => `  (${q(p.id)}, ${q(p.categoria)}, ${q(p.categoria_nombre)}, ${q(p.nombre)}, ${q(p.descripcion)}, ${p.precio.toFixed(2)}, ${p.orden})`)
    .join(",\n") +
  "\non conflict (id) do update set\n  category = excluded.category, category_name = excluded.category_name,\n  name = excluded.name, description = excluded.description, sort_order = excluded.sort_order;\n" +
  "-- Nota: si el producto ya existe NO se pisa el precio que haya puesto el dueño.\n";
fs.mkdirSync(path.join(ROOT, "supabase"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "supabase/seed.sql"), seed);
console.log(`\n${productos.length} productos, ${imagenes.size} imágenes.`);
