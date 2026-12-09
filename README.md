# El Rey Peruano · elreyperuano.com en Next.js

Sitio de **El Rey Peruano** rediseñado para verse bien en celular, tablet y computadora, con los mismos
textos, fotos originales, marca (negro y dorado) y pedidos por WhatsApp del sitio de Hostinger Builder,
más un panel privado en **/admin** donde el dueño **solo puede cambiar precios**.

- Página pública: Next.js 16 + TypeScript + Tailwind CSS (diseño responsive propio).
- Panel /admin: Next.js + Tailwind CSS.
- Base de datos y login: **Supabase** (plan gratuito).
- Alojamiento: **Cloudflare Workers** (plan gratuito, permite uso comercial) mediante OpenNext.
- Imágenes: las **fotos originales** del sitio, optimizadas a **AVIF + WebP** en varios tamaños; el navegador
  descarga solo el que necesita según la pantalla.

> La primera versión (copia idéntica del HTML/CSS de Hostinger) quedó en el historial de git
> (commit `cc25618`), por si alguna vez hiciera falta volver a ella.

Costo adicional previsto: **$0** dentro de los límites gratuitos de Supabase y Cloudflare.

---

## 1. ¿Dónde está cada parte?

| Ruta | Qué es |
|---|---|
| `src/app/(sitio)/page.tsx` | Página de inicio (`/`) |
| `src/app/(sitio)/como-ordenar/`, `ubicaciones/`, `contacto/`, `terminos-y-condiciones/` | Páginas informativas |
| `src/app/(sitio)/ceviches/`, `pollos/`, `criollos/`, `especiales/`, `especialidades/`, `entradas/`, `bebidas/`, `porciones/` | Páginas de menú (con precios dinámicos) |
| `src/app/(sitio)/layout.tsx` | Layout público: encabezado, pie de página, botón de WhatsApp y datos para Google |
| `src/app/(sitio)/estilos.css` | Colores, tipografías (Montserrat + Playfair) y estilos base (Tailwind) |
| `src/app/admin/login/page.tsx` | Inicio de sesión del dueño (`/admin/login`) |
| `src/app/admin/page.tsx` | Panel de precios (`/admin`), protegido con sesión |
| `src/app/admin/actions.ts` | Acciones del servidor: login, logout y guardar precios (con validación) |
| `src/app/admin/admin.css` | Estilos del panel (Tailwind) |
| `src/components/sitio/` | Piezas del sitio público: `Encabezado` (menú y hamburguesa), `PieDePagina`, `PaginaMenu` (platos con precio y botón Pedir), `BandaTitulo`, `Foto` (imágenes optimizadas), `FormPedido` (contacto → WhatsApp), `FormPromo`, `WhatsAppFlotante` |
| `src/components/PriceEditor.tsx` | Editor de precios del panel |
| `src/components/LoginForm.tsx` | Formulario de inicio de sesión |
| `src/lib/precios.ts` | Lee precios de Supabase (si falla, usa los originales) |
| `src/lib/sitio.ts` | Datos del restaurante (WhatsApp, dirección, horario, redes) y categorías del menú |
| `src/lib/imagenes.ts` | Lista de imágenes y sus tamaños disponibles |
| `src/lib/supabase/` | Conexión con Supabase (`config.ts`, `server.ts`) |
| `src/content/productos.generated.json` | Los 65 platos: nombres, descripciones, orden y precios originales |
| `public/img/` | Fotos optimizadas (AVIF + WebP, de 96 a 1920 px de ancho) |
| `public/fonts/` | Tipografías |
| `supabase/schema.sql` | Tablas, seguridad (RLS) y permiso **solo sobre la columna price** |
| `supabase/seed.sql` | Productos y precios iniciales |
| `supabase/instalar-todo.sql` | Todo lo anterior + permiso al dueño, en un solo archivo |
| `scripts/create-owner.mjs` | Crea la cuenta del dueño en Supabase Auth |
| `scripts/optimize-images.mjs` | Genera las variantes AVIF/WebP desde las fotos originales |
| `wrangler.jsonc`, `open-next.config.ts` | Configuración de Cloudflare Workers |
| `.env.example` | Plantilla de variables (copiar como `.env.local`) |

### Cómo funcionan los precios
Nombres, descripciones y orden de los platos están fijos en `src/content/productos.generated.json`.
En cada visita, las páginas leen los **precios** de Supabase y los muestran en el menú, en las tarjetas
"Desde $…" del inicio y **dentro del mensaje de WhatsApp** ("Hola, quiero pedir: … - $8.50").
Cuando el dueño guarda un precio, la página lo muestra al instante, sin volver a desplegar.
Si Supabase no respondiera, se muestran los precios originales.

### Formularios
- **Contacto → "Ordenar ahora"**: abre WhatsApp con nombre, dirección, teléfono y pedido ya escritos.
  No se guarda nada en ningún servidor.
- **"Accede a nuestras promociones"** (pie de página): igual que en el sitio original, lleva al menú de ceviches.

---

## 2. Lo que debes hacer (paso a paso)

### Paso 1 · Instalar y probar en tu computadora
```bash
npm install
npm run dev
```
Abre http://localhost:3000. Sin Supabase configurado ya se ve el sitio completo con los precios originales.

### Paso 2 · Supabase (proyecto "El rey peruano" ya creado)
1. **Authentication → Users → Add user → Create new user**: correo `elrey@peruano.com`, la contraseña del dueño,
   y marca **Auto Confirm User**.
2. **SQL Editor → New query** → pega todo `supabase/instalar-todo.sql` → **Run**.
   Al final debe mostrar `productos = 65` y `propietarios = 1`. (Se puede ejecutar de nuevo sin romper nada.)
3. **Authentication → Sign In / Providers → Email**: desactiva **"Allow new users to sign up"**.

### Paso 3 · Variables de entorno
`.env.local` ya viene con la URL y la publishable key del proyecto (son públicas por diseño).
**Nunca** pongas la *secret / service_role key* en `.env.local` ni en GitHub.

### Paso 4 · (Opcional) Cambiar la contraseña del dueño más adelante
Supabase → Authentication → Users → el usuario → *Reset password*, o con `npm run crear-dueno`
(ver comentarios en `scripts/create-owner.mjs`).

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
