// Optimiza las fotos ORIGINALES del sitio (assets.zyrosite.com) con sharp.
//
//   npm run images          (añade --force para regenerar todo)
//
// - Descarga cada original una sola vez a scripts/clonar/originales/ (no se sube a git).
// - Genera AVIF + WebP en public/img/<nombre>-<ancho>.{avif,webp}.
//   Anchos pequeños (<= 768) para móvil y grandes para computadora; el navegador
//   elige el adecuado con srcset/sizes (ver src/components/Foto.tsx).
// - Respeta transparencia (platos recortados) y nunca agranda una imagen.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ORIG = path.join(ROOT, "scripts/clonar/originales");
const OUT = path.join(ROOT, "public/img");
const CDN = "https://assets.zyrosite.com/IHslzYHmjkLCCOxH/";
const forzar = process.argv.includes("--force");

// nombre -> [archivo original, anchos, recorte cuadrado? (true = enfoque automático, o "centre")]
// Mantener sincronizado con IMAGENES en src/lib/imagenes.ts.
const FONDO = [480, 768, 1280, 1920];
const LISTA = {
  "marco-ceviches": ["cevich-1-yFNKFvi0CZM50vaS.jpg", FONDO],
  "marco-pollos": ["polloss-p5fgvziPhSaUX3Zu.jpg", FONDO],
  "marco-criollos": ["talla-Dx4Y5U98UmmkGSE6.jpg", FONDO],
  "marco-especiales": ["especial-NyJlVa9TWKGOgAYe.jpg", FONDO],
  "marco-especialidades": ["espcialidades-HIU21EXXnenrMxu2.jpg", FONDO],
  "marco-entradas": ["entradas-A9Ni22g6bVS5UHaL.jpg", FONDO],
  "marco-bebidas": ["bebidas-c6OSZ99mpnNBG1L9.jpg", FONDO],
  "marco-porciones": ["porciones-Hr2z1UlssoJZvfJn.jpg", FONDO],
  "marco-contacto": ["cevi-mKyjPa55EyiM7wtG.jpg", FONDO],
  "fondo-pollo": ["ll-rvwvPlJWUGabIlex.png", FONDO],
  "foto-lomo": ["lomo-salteado-NvkBJ5xna1XYzdG3.jpg", FONDO],
  "foto-ceviche": ["chatgpt-image-19-mar-2026-15_08_27-YtuzWeRgh83uUkeg.png", [480, 768, 1280]],
  "foto-ceviche-cerca": ["pls-lo762fgkTROnr1Fp.png", [480, 768, 1248]],
  "foto-sabores": ["sdda-UawQL6YgBQh3ACLe.jpg", [480, 768, 1280]],
  "foto-ceviche-vertical": ["gemini_generated_image_pavrqppavrqppavr-emtbV466Z4NCGqUV.png", [480, 768]],
  "portada-ceviche": ["ajisis-77D8TTlkR18jFv3m.png", [480, 768, 1280, 2048]],
  "circulo-ceviche-1": ["pes-Nq7VBnG0s5a4bNgE.png", [240, 480], true],
  "circulo-ceviche-2": ["chatgpt-image-19-mar-2026-15_08_27-YtuzWeRgh83uUkeg.png", [240, 480], "centre"],
  "plato-ceviche": ["nuevo-plato-xF1D7UHdb93O1rvb.png", [480, 768, 1280]],
  "plato-pollo": ["qwj-1-OqgEzmH8CMAk4PMT.png", [480, 768, 1024]],
  logo: ["logoperuano-4q3zi0R2zxedIHrd.png", [96, 192, 384]],
  "galeria-1": ["gemini_generated_image_g5bv05g5bv05g5bv-pLNRMWVOAD31fo0u.png", [400, 800], true],
  "galeria-2": ["whatsapp-image-2026-02-22-at-11.03.08-wlgGDNCIMzmPcXDe.jpeg", [400, 800], true],
  "galeria-3": ["whatsapp-image-2026-02-15-at-12.27.57-Glxb5QacVA7wD2cy.jpeg", [400, 800], true],
  "galeria-4": ["mer-39ohcQWrrcwQvtKB.jpg", [400, 800], "centre"],
  "galeria-5": ["gemini_generated_image_ouk575ouk575ouk5-UKZ9MahgPKhZwHtu.png", [400, 800], true],
  "galeria-6": ["gemini_generated_image_hz9a03hz9a03hz9a-TpBt4xLGVz1IoQTb.png", [400, 800], true],
};

fs.mkdirSync(ORIG, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

async function original(archivo) {
  const destino = path.join(ORIG, archivo);
  if (!fs.existsSync(destino)) {
    const r = await fetch(CDN + encodeURIComponent(archivo));
    if (!r.ok) throw new Error(`No se pudo descargar ${archivo}: ${r.status}`);
    fs.writeFileSync(destino, Buffer.from(await r.arrayBuffer()));
    console.log("↓", archivo);
  }
  return destino;
}

let total = 0;
for (const [nombre, [archivo, anchos, cuadrado]] of Object.entries(LISTA)) {
  const src = await original(archivo);
  const meta = await sharp(src).metadata();
  for (const pedido of anchos) {
    const w = cuadrado ? pedido : Math.min(pedido, meta.width); // nunca agranda
    const salida = path.join(OUT, `${nombre}-${w}`);
    if (!forzar && fs.existsSync(salida + ".webp") && fs.existsSync(salida + ".avif")) continue;
    const p = cuadrado
      ? sharp(src).rotate().resize({ width: w, height: w, fit: "cover", position: cuadrado === true ? "attention" : cuadrado })
      : sharp(src).rotate().resize({ width: w, withoutEnlargement: true });
    await Promise.all([
      p.clone().webp({ quality: 78, effort: 5 }).toFile(salida + ".webp"),
      p.clone().avif({ quality: 50, effort: 5 }).toFile(salida + ".avif"),
    ]);
    total += 2;
  }
  process.stdout.write(".");
}
console.log(`\n${total} archivos generados en public/img/.`);
