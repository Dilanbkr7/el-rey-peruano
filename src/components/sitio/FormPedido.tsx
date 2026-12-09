"use client";
// Formulario de pedido: arma el mensaje y abre WhatsApp con los datos del cliente.
// Los datos no se guardan en ningún servidor.
import { useState } from "react";
import { enlaceWhatsApp } from "@/lib/sitio";
import { IconoWhatsApp } from "./Iconos";

const campo =
  "w-full rounded-xl border border-linea bg-fondo px-4 py-3 text-sm text-crema placeholder:text-suave/60 focus:border-oro focus:outline-none";

export default function FormPedido() {
  const [enviado, setEnviado] = useState(false);
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const texto = [
          "Hola, quiero hacer un pedido.",
          `Nombre: ${d.get("nombre") || "-"}`,
          `Dirección: ${d.get("direccion")}`,
          `Teléfono: ${d.get("telefono")}`,
          d.get("pedido") ? `Pedido: ${d.get("pedido")}` : "",
        ]
          .filter(Boolean)
          .join("\n");
        window.open(enlaceWhatsApp(texto), "_blank", "noopener");
        setEnviado(true);
      }}
    >
      <div>
        <label htmlFor="f-nombre" className="mb-1.5 block text-xs font-semibold tracking-wide text-suave uppercase">
          Nombre completo
        </label>
        <input id="f-nombre" name="nombre" autoComplete="name" className={campo} />
      </div>
      <div>
        <label htmlFor="f-direccion" className="mb-1.5 block text-xs font-semibold tracking-wide text-suave uppercase">
          Dirección <span className="text-oro">*</span>
        </label>
        <input id="f-direccion" name="direccion" required autoComplete="street-address" className={campo} />
      </div>
      <div>
        <label htmlFor="f-telefono" className="mb-1.5 block text-xs font-semibold tracking-wide text-suave uppercase">
          Teléfono <span className="text-oro">*</span>
        </label>
        <input id="f-telefono" name="telefono" type="tel" required autoComplete="tel" inputMode="tel" className={campo} />
      </div>
      <div>
        <label htmlFor="f-pedido" className="mb-1.5 block text-xs font-semibold tracking-wide text-suave uppercase">
          ¿Qué deseas pedir? <span className="font-normal normal-case">(opcional)</span>
        </label>
        <textarea id="f-pedido" name="pedido" rows={3} className={campo} />
      </div>
      <button type="submit" className="boton boton-oro w-full py-3.5">
        <IconoWhatsApp className="size-4" /> Ordenar ahora
      </button>
      <p role="status" className="min-h-5 text-center text-sm text-oro-claro">
        {enviado ? "Gracias por tu pedido. Termina de enviarlo en WhatsApp." : ""}
      </p>
    </form>
  );
}
