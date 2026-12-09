import BandaTitulo from "@/components/sitio/BandaTitulo";
import { metadatos } from "@/lib/sitio";

export const dynamic = "force-dynamic";
export const metadata = metadatos(
  "/terminos-y-condiciones",
  "Términos y condiciones - Mar y Brasas | El Rey Peruano",
  "Lee nuestros términos y condiciones para pedidos de ceviches, pollo asado y bebidas en Mar y Brasas. Pago manual y entrega segura."
);

// Texto del sitio original. Cada sección: título y párrafos; "lista" = viñetas.
const INTRO = "Bienvenido a nuestro sitio web. Al acceder y utilizar este sitio, usted acepta cumplir y estar sujeto a los siguientes términos y condiciones. Si no está de acuerdo con alguno de estos términos, le solicitamos no utilizar nuestro sitio web.";
const SECCIONES: { titulo: string; parrafos: string[]; lista?: string[]; cierre?: string }[] = [
  {
    "titulo": "1. Información del Sitio",
    "parrafos": [
      "Toda la información, imágenes, menús, precios y promociones presentes en este sitio web son proporcionados únicamente con fines informativos. Nos esforzamos por mantener la información actualizada, pero no garantizamos que todos los contenidos estén libres de errores o sean completamente precisos."
    ]
  },
  {
    "titulo": "2. Uso del Sitio",
    "parrafos": [
      "El usuario se compromete a utilizar este sitio web únicamente para fines legales y de acuerdo con estos términos. Queda prohibido el uso del sitio para:"
    ],
    "lista": [
      "Violar cualquier ley o regulación aplicable.",
      "Subir o transmitir material que sea ilegal, dañino, amenazante, difamatorio, obsceno o que infrinja derechos de terceros.",
      "Interferir con el funcionamiento del sitio o los servidores que lo soportan."
    ],
    "cierre": "Nos reservamos el derecho de suspender o restringir el acceso de cualquier usuario que incumpla estos términos."
  },
  {
    "titulo": "3. Propiedad Intelectual",
    "parrafos": [
      "Todo el contenido presente en este sitio web, incluyendo textos, imágenes, logotipos, menús, gráficos, videos y software, es propiedad de nuestra empresa o de sus respectivos propietarios y está protegido por leyes de propiedad intelectual.",
      "Queda prohibida la reproducción, distribución, modificación o uso de cualquier contenido del sitio sin nuestro consentimiento previo y por escrito."
    ]
  },
  {
    "titulo": "4. Pedidos y Precios",
    "parrafos": [
      "Los precios y disponibilidad de los productos en línea están sujetos a cambios sin previo aviso.",
      "Nos reservamos el derecho de corregir errores tipográficos, descripciones o precios.",
      "Todos los pedidos están sujetos a aceptación por nuestra parte, y nos reservamos el derecho de rechazar cualquier pedido por razones de stock, disponibilidad o políticas internas."
    ]
  },
  {
    "titulo": "5. Pagos y Métodos de Compra",
    "parrafos": [
      "Los pagos se realizarán mediante los métodos indicados en el sitio web.",
      "Garantizamos que las transacciones sean seguras, pero no nos hacemos responsables por problemas ocasionados por proveedores externos de pago.",
      "El cliente es responsable de proporcionar información de pago correcta y actualizada."
    ]
  },
  {
    "titulo": "6. Entregas y Envíos",
    "parrafos": [
      "Los tiempos de entrega son aproximados y pueden variar según la ubicación y la disponibilidad del producto.",
      "No nos hacemos responsables por retrasos ocasionados por causas ajenas a nuestra empresa, como tráfico, clima, o fuerza mayor."
    ]
  },
  {
    "titulo": "7. Cancelaciones y Reembolsos",
    "parrafos": [
      "Las cancelaciones de pedidos están sujetas a nuestra aprobación y políticas internas.",
      "Los reembolsos se procesarán únicamente en caso de errores en el pedido, productos dañados o situaciones aprobadas por nuestro equipo de atención al cliente.",
      "No se aceptan devoluciones de alimentos preparados que hayan sido entregados correctamente y en condiciones aptas para su consumo."
    ]
  },
  {
    "titulo": "8. Privacidad",
    "parrafos": [
      "Toda la información personal proporcionada por los usuarios será tratada de acuerdo con nuestra Política de Privacidad.",
      "Nos comprometemos a proteger la privacidad y seguridad de los datos de nuestros clientes, utilizando medidas de seguridad razonables para evitar accesos no autorizados."
    ]
  },
  {
    "titulo": "9. Limitación de Responsabilidad",
    "parrafos": [
      "Nuestra empresa no será responsable de daños directos, indirectos, incidentales o consecuentes que puedan derivarse del uso del sitio web o de los productos adquiridos.",
      "La responsabilidad máxima estará limitada al valor del producto adquirido en nuestro sitio web."
    ]
  },
  {
    "titulo": "10. Modificaciones de los Términos",
    "parrafos": [
      "Nos reservamos el derecho de actualizar, modificar o cambiar estos términos y condiciones en cualquier momento. Los cambios serán efectivos inmediatamente después de su publicación en el sitio web. Se recomienda revisar periódicamente esta sección para estar informado sobre posibles modificaciones."
    ]
  },
  {
    "titulo": "11. Ley Aplicable y Jurisdicción",
    "parrafos": [
      "Estos términos y condiciones se rigen por las leyes de la República del Perú. Cualquier disputa que surja del uso de este sitio web o de la relación con nuestra empresa será sometida a la jurisdicción de los tribunales competentes en Perú."
    ]
  },
  {
    "titulo": "12. Contacto",
    "parrafos": [
      "Si tiene preguntas, dudas o comentarios sobre estos Términos y Condiciones, puede contactarnos a través de los medios de contacto proporcionados en nuestro sitio web."
    ]
  }
];

export default function Terminos() {
  return (
    <>
      <BandaTitulo fondo="marco-ceviches" antetitulo="Legal" titulo="Términos y condiciones" />
      <article className="contenedor max-w-3xl py-12 md:py-16">
        <p className="text-pretty leading-relaxed text-crema/90">{INTRO}</p>
        {SECCIONES.map((s) => (
          <section key={s.titulo} className="mt-10">
            <h2 className="font-serif text-xl text-oro md:text-2xl">{s.titulo}</h2>
            {s.parrafos.map((p) => (
              <p key={p} className="mt-3 text-sm leading-relaxed text-suave md:text-[0.95rem]">
                {p}
              </p>
            ))}
            {s.lista && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-suave marker:text-oro md:text-[0.95rem]">
                {s.lista.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
            {s.cierre && <p className="mt-3 text-sm leading-relaxed text-suave md:text-[0.95rem]">{s.cierre}</p>}
          </section>
        ))}
      </article>
    </>
  );
}
