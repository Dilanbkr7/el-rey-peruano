# El Rey Peruano · elreyperuano.com en Next.js

Copia **idéntica** del sitio actual de Hostinger Builder (mismo HTML, mismo CSS, mismas fotos y tipografías),
más un panel privado en **/admin** donde el dueño **solo puede cambiar precios**.

- Página pública: Next.js 16 + TypeScript. Usa el CSS original de Hostinger, sin Tailwind, para no alterar nada.
- Panel /admin: Next.js + Tailwind CSS.
- Base de datos y login: **Supabase** (plan gratuito).
- Alojamiento: **Cloudflare Workers** (plan gratuito, permite uso comercial) mediante OpenNext.
- Imágenes: las **fotos originales** del sitio, optimizadas a **AVIF + WebP** en variantes móvil y desktop.

Costo adicional previsto: **$0** dentro de los límites gratuitos de Supabase y Cloudflare.

---

## 1. ¿Dónde está cada parte?

| Ruta | Qué es |
|---|---|
| `src/app/(sitio)/page.tsx` | Página de inicio (`/`) |
| `src/app/(sitio)/como-ordenar/`, `ubicaciones/`, `contacto/`, `terminos-y-condiciones/` | Páginas informativas |
| `src/app/(sitio)/ceviches/`, `pollos/`, `criollos/`, `especiales/`, `especialidades/`, `entradas/`, `bebidas/`, `porciones/` | Páginas de menú (con precios dinámicos) |
| `src/app/(sitio)/layout.tsx` | Layout público: carga el CSS original y las tipografías |
| `src/app/(sitio)/fuentes.css` | Tipografías (Montserrat, Mulish, Poppins, Open Sans, PT Serif, Playfair) servidas desde `public/fonts` |
| `src/app/(sitio)/zyro-raiz.css`, `sitio.css` | Variables originales y 2 ajustes mínimos de la migración |
| `public/css/zyro-1.css`, `zyro-2.css` | CSS **original** de Hostinger Builder, sin modificar |
| `src/app/admin/login/page.tsx` | Inicio de sesión del dueño (`/admin/login`) |
| `src/app/admin/page.tsx` | Panel de precios (`/admin`), protegido con sesión |
| `src/app/admin/actions.ts` | Acciones del servidor: login, logout y guardar precios (con validación) |
| `src/app/admin/admin.css` | Estilos del panel (Tailwind) |
| `src/components/PaginaClonada.tsx` | Pinta una página original y le pone los precios vigentes |
| `src/components/SiteBehavior.tsx` | Lo interactivo del sitio: menú hamburguesa, animaciones, formulario, carrito |
| `src/components/PriceEditor.tsx` | Editor de precios del panel |
| `src/components/LoginForm.tsx` | Formulario de inicio de sesión |
| `src/lib/precios.ts` | Lee precios de Supabase (si falla, usa los originales) |
| `src/lib/supabase/` | Conexión con Supabase (`config.ts`, `server.ts`) |
| `src/content/paginas.generated.ts` | HTML de las 13 páginas (generado, no editar a mano) |
| `src/content/productos.generated.json` | Los 65 productos y precios originales |
| `public/images/mobile/` y `public/images/desktop/` | Fotos optimizadas (AVIF + WebP) |
| `public/fonts/` | Tipografías |
| `supabase/schema.sql` | Tablas, seguridad (RLS) y permiso **solo sobre la columna price** |
| `supabase/seed.sql` | Productos y precios iniciales |
| `scripts/create-owner.mjs` | Crea la cuenta del dueño en Supabase Auth |
| `scripts/optimize-images.mjs` | Genera las variantes AVIF/WebP desde las fotos originales |
| `scripts/clonar/` | Herramientas de la clonación: capturas del sitio original y el convertidor |
| `wrangler.jsonc`, `open-next.config.ts` | Configuración de Cloudflare Workers |
| `.env.example` | Plantilla de variables (copiar como `.env.local`) |

El encabezado (Header) y el pie de página (Footer) forman parte del HTML original de cada página,
por eso no son componentes separados: así se garantiza que queden exactamente iguales.

### Cómo funcionan los precios
Cada precio del menú quedó marcado en el HTML como `{{precio:id-del-producto}}`. En cada visita,
`PaginaClonada` lee los precios de Supabase y los reemplaza, **también dentro de los enlaces de WhatsApp**
("Hola quiero pedir … - $8.50"). Cuando el dueño guarda un precio, la página lo muestra al instante,
sin volver a desplegar. Si Supabase no respondiera, se muestran los precios originales.

---

## 2. Lo que debes hacer (paso a paso)

### Paso 1 · Instalar y probar en tu computadora
```bash
npm install
npm run dev
```
Abre http://localhost:3000. Sin Supabase configurado ya se ve el sitio completo con los precios originales.

### Paso 2 · Crear el proyecto en Supabase (gratis)
1. Entra a https://supabase.com → **New project** (nombre: `el-rey-peruano`, región: la más cercana a Ecuador, p. ej. *East US*).
2. **SQL Editor** → New query → pega todo `supabase/schema.sql` → **Run**.
3. Otra query → pega `supabase/seed.sql` → **Run** (carga los 65 productos).
4. **Authentication → Sign In / Providers → Email**: desactiva **"Allow new users to sign up"** (nadie más puede registrarse).

### Paso 3 · Variables de entorno
Copia `.env.example` como `.env.local` y llena:
- `NEXT_PUBLIC_SUPABASE_URL` → Project Settings → Data API → *Project URL*
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` → Project Settings → API Keys → *Publishable key*
  (si tu proyecto muestra *anon key*, usa `NEXT_PUBLIC_SUPABASE_ANON_KEY`).

La publishable/anon key es pública por diseño; la seguridad la dan las reglas de `schema.sql`.
**Nunca** pongas la *secret / service_role key* en `.env.local` ni en GitHub.

### Paso 4 · Crear la cuenta del dueño
En la terminal de VS Code (PowerShell), con la **secret key** solo para este comando:
```powershell
$env:SUPABASE_URL="https://TU-PROYECTO.supabase.co"
$env:SUPABASE_SERVICE_ROLE_KEY="(secret key de Supabase)"
$env:OWNER_EMAIL="(correo del dueño)"
$env:OWNER_PASSWORD="(contraseña inicial)"
npm run crear-dueno
```
Crea el usuario ya confirmado y lo registra como propietario. Si lo vuelves a ejecutar, actualiza la contraseña.
Después cierra la terminal para que la clave no quede en memoria. Recomendado: cambiar la contraseña
inicial antes de publicar (vuelve a ejecutar este paso con otra contraseña).

### Paso 5 · Probar el panel
`npm run dev` → http://localhost:3000/admin → entra con el correo del dueño → cambia un precio → **Guardar cambios**
→ abre la página del menú: el precio nuevo aparece (también en el mensaje de WhatsApp).

### Paso 6 · Subir a GitHub y desplegar en Cloudflare (gratis)
1. Crea un repositorio **privado** en GitHub y sube el proyecto (`.env.local` no se sube: está en `.gitignore`).
2. Crea una cuenta en https://dash.cloudflare.com (Workers Free no pide tarjeta).
3. Desde tu computadora:
   ```bash
   npx wrangler login
   npm run deploy
   ```
   `npm run deploy` compila con las variables de `.env.local` y publica el Worker `el-rey-peruano`.
   Obtendrás una URL de prueba `https://el-rey-peruano.<tu-subdominio>.workers.dev`.
   *(Alternativa con despliegue automático: Cloudflare → Workers & Pages → Create → Import a repository;
   en "Build variables" añade las dos variables `NEXT_PUBLIC_…`; build command `npx opennextjs-cloudflare build`;
   deploy command `npx opennextjs-cloudflare deploy`.)*
4. Revisa la URL de prueba en móvil y desktop, y el panel `/admin`.

### Paso 7 · Apuntar el dominio (AL FINAL, todavía no)
**No cambies los DNS ni borres el sitio de Hostinger hasta aprobar la versión nueva.** Cuando esté aprobada:
1. En Cloudflare: **Add a site** → `elreyperuano.com` (plan Free). Cloudflare te dará 2 *nameservers*.
2. Antes de cambiar nada, anota en Hostinger los registros de correo (MX, TXT) si se usan, para copiarlos en Cloudflare.
3. En Hostinger (hPanel → Dominios → elreyperuano.com → Nameservers): cambia a los nameservers de Cloudflare.
4. En Cloudflare → Workers & Pages → `el-rey-peruano` → Settings → **Domains & Routes** → *Add Custom Domain*:
   `elreyperuano.com` y `www.elreyperuano.com`. El certificado SSL es automático y gratuito.
5. Cuando todo funcione, ya puedes dar de baja Hostinger Builder (el dominio sigue renovándose en Hostinger).

---

## 3. Seguridad (probada)

Implementada en PostgreSQL (`supabase/schema.sql`) y comprobada con pruebas:
- Visitantes: solo **leer** productos.
- Dueño: solo puede modificar la columna **price** (cambiar nombre, crear o borrar productos → *permission denied*).
- Otro usuario autenticado que no esté en `admins`: no puede cambiar nada.
- Precio validado en el panel, en el servidor (zod) y en la base de datos (0.01 – 9999.99).
- Cada cambio queda en `price_history` (precio anterior, nuevo, quién y cuándo).
- Sin registro público; `/admin` no se indexa en Google.

---

## 4. Notas de la migración

- **Precios dentro de las fotos de la portada** ("Desde $9.50", etc.): son parte de las imágenes originales; no cambian desde el panel.
- En el sitio original, el WhatsApp del **Ceviche de mero** pedía $9.50 aunque el menú decía $8.50. Ahora ambos usan el precio del panel ($8.50 inicial).
- El **carrito** de Hostinger no se migra (la tienda vive en Hostinger); el ícono lleva a "Cómo ordenar".
- El formulario **"Accede a nuestras promociones"** hace lo mismo que el original: lleva a la página de Ceviches (no guardaba datos).
- La página **/promociones** no existe en el sitio original (da 404), así que no se creó.

## 5. Comandos

| Comando | Para qué |
|---|---|
| `npm run dev` | Desarrollo local (http://localhost:3000) |
| `npm run build` | Compilar Next.js |
| `npm run preview` | Probar la versión de Cloudflare en local |
| `npm run deploy` | Publicar en Cloudflare Workers |
| `npm run crear-dueno` | Crear/actualizar la cuenta del dueño |
| `npm run images` | Regenerar imágenes optimizadas (`npm run images -- --force` para rehacerlas todas) |
| `npm run clonar` | Volver a convertir las capturas del sitio original |
