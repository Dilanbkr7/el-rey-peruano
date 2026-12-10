// Precio con estilo de carta: "$" y centavos pequeños en alto, número en dorado.
export default function Precio({ valor, className = "" }: { valor: number; className?: string }) {
  const [entero, centavos] = valor.toFixed(2).split(".");
  return (
    <span
      className={`inline-flex items-start font-sans leading-none font-semibold tracking-tight text-transparent [font-variant-numeric:lining-nums_tabular-nums] bg-gradient-to-b from-oro-claro via-oro to-oro-oscuro bg-clip-text ${className}`}
      aria-label={`$${entero}.${centavos}`}
    >
      <span className="mt-[0.12em] mr-[0.06em] text-[0.5em]">$</span>
      <span className="text-[1em]">{entero}</span>
      <span className="mt-[0.12em] ml-[0.04em] text-[0.5em] underline decoration-oro/60 decoration-1 underline-offset-[0.18em]">
        {centavos}
      </span>
    </span>
  );
}
