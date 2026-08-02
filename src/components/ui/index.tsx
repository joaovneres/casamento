import { Ornamento } from "./Florais";

export function Secao({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-20 px-5 py-16 sm:px-6 sm:py-20 ${className}`}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function TituloSecao({
  eyebrow,
  titulo,
  className = "",
  eyebrowClassName = "text-xs",
}: {
  eyebrow?: string;
  titulo: string;
  className?: string;
  eyebrowClassName?: string;
}) {
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      {eyebrow && <p className={`eyebrow text-ameixa/80 ${eyebrowClassName}`}>{eyebrow}</p>}
      <h2 className="mt-3 font-[family-name:var(--font-titulo)] text-3xl tracking-wide text-tinta sm:text-4xl lg:text-5xl">
        {titulo}
      </h2>
      <Ornamento className="mt-5 h-5 w-48 text-salvia" />
    </div>
  );
}

export function Botao({
  children,
  className = "",
  variante = "solido",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: "solido" | "contorno";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm eyebrow transition disabled:opacity-50 disabled:cursor-not-allowed";
  const estilos =
    variante === "solido"
      ? "bg-ameixa text-offwhite hover:bg-[#5a3560] shadow-sm"
      : "border border-ameixa/40 text-ameixa hover:bg-lavanda-suave";
  return (
    <button className={`${base} ${estilos} ${className}`} {...props}>
      {children}
    </button>
  );
}
