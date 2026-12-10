// Pantalla que se muestra cuando la variable SITIO_SUSPENDIDO = "si" en Cloudflare.
// Mensaje neutro para los clientes del restaurante; el panel /admin sigue funcionando.
export default function Suspendido() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div className="max-w-md">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/logo-192.webp" alt="El Rey Peruano" width={96} height={96} className="mx-auto size-24" />
        <h1 className="titulo-lg mt-6">Sitio temporalmente desactivado</h1>
        <p className="mt-4 text-sm leading-relaxed text-suave md:text-base">
          Estamos realizando ajustes en nuestra página. Volveremos muy pronto. ¡Gracias por tu paciencia!
        </p>
      </div>
    </main>
  );
}
