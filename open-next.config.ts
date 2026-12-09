// Configuración de OpenNext para Cloudflare Workers.
// Sin caché incremental (R2): todas las páginas leen los precios en cada visita,
// así no hace falta activar servicios que pidan tarjeta.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig({});
