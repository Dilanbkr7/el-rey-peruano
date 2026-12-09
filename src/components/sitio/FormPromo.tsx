"use client";
// "Accede a nuestras promociones": como en el sitio original, lleva al menú de ceviches.
// No guarda ni envía datos personales.
import { useRouter } from "next/navigation";

export default function FormPromo() {
  const router = useRouter();
  return (
    <form
      className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        router.push("/ceviches");
      }}
    >
      <label className="sr-only" htmlFor="promo-nombre">
        Nombre completo
      </label>
      <input
        id="promo-nombre"
        name="nombre"
        required
        autoComplete="name"
        placeholder="Nombre completo"
        className="min-w-0 flex-1 rounded-full border border-linea bg-panel px-5 py-3 text-sm text-crema placeholder:text-suave/70 focus:border-oro focus:outline-none"
      />
      <button type="submit" className="boton boton-oro shrink-0">
        Acceder ahora
      </button>
    </form>
  );
}
