// Optimiza las fotos ORIGINALES del sitio (assets.zyrosite.com) con sharp.
//
//   npm run images
//
// - Descarga cada original una sola vez a scripts/clonar/originales/ (no se sube a git).
// - Genera AVIF y WebP en public/images/mobile (<= 768 px) y public/images/desktop (> 768 px).
// - Respeta transparencia, relación de aspecto y encuadre (los recortes w×h se hacen
//   centrados, igual que el CDN de Hostinger). Nunca agranda una imagen.
// La lista de variantes la escribe scripts/clonar/convertir.mjs en scripts/clonar/imagenes.json.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ORIG = path.join(ROOT, "scripts/clonar/originales");
const OUT = path.join(ROOT, "public/images");
const CDN = "https://assets.zyrosite.com/IHslzYHmjkLCCOxH/";
const lista = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts/clonar/imagenes.json"), "utf8"));

fs.mkdirSync(ORIG, { recursive: true });
for (const c of ["mobile", "desktop"]) fs.mkdirSync(path.join(OUT, c), { recursive: true });

const base = (a) => a.replace(/\.[a-z0-9]+$/i, "");
const carpeta = (w) => (w <= 768 ? "mobile" : "desktop");
const forzar = process.argv.includes("--force");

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

async function escribir(pipeline, salidaSinExt) {
  const jobs = [];
  if (forzar || !fs.existsSync(salidaSinExt + ".webp"))
    jobs.push(pipeline.clone().webp({ quality: 80, effort: 5 }).toFile(salidaSinExt + ".webp"));
  if (forzar || !fs.existsSync(salidaSinExt + ".avif"))
    jobs.push(pipeline.clone().avif({ quality: 55, effort: 5 }).toFile(salidaSinExt + ".avif"));
  await Promise.all(jobs);
}

let total = 0;
for (const [archivo, { widths, crops }] of Object.entries(lista)) {
  const src = await original(archivo);
  const meta = await sharp(src).metadata();
  for (const w of widths) {
    const p = sharp(src).rotate().resize({ width: Math.min(w, meta.width), withoutEnlargement: true });
    await escribir(p, path.join(OUT, carpeta(w), `${base(archivo)}-${w}`));
    total++;
  }
  for (const c of crops) {
    const [w, h] = c.split("x").map(Number);
    const p = sharp(src).rotate().resize({ width: w, height: h, fit: "cover", position: "centre" });
    await escribir(p, path.join(OUT, carpeta(w), `${base(archivo)}-${w}x${h}`));
    total++;
  }
  process.stdout.write(".");
}
console.log(`\n${total} variantes (AVIF + WebP) en public/images/.`);
