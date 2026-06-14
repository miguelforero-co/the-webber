import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Nosotros — Criteria",
  description:
    "Criteria nace de una tesis: la IA solo vale cuando opera con el juicio de quien sabe hacer el trabajo.",
};

const PRINCIPLES = [
  [
    "El criterio se entrevista",
    "Cada agente nace de sesiones con operadores reales de su industria: qué verifican, dónde dudan, cuándo paran. Ese juicio, no el default de un modelo, es el producto.",
  ],
  [
    "Se certifica contra el operador",
    "Un agente solo entra al catálogo cuando su trabajo es indistinguible del estándar del operador que lo certificó. Si no pasa el umbral, vuelve al banco.",
  ],
  [
    "Se audita siempre",
    "Cada entregable sale con su razonamiento a la vista. Usted no confía en una caja negra: revisa el criterio aplicado, paso por paso.",
  ],
];

export default function NosotrosPage() {
  return (
    <main className="bg-linen text-ink">
      <SiteNav />
      <section className="px-7 pb-24 pt-36 sm:px-12">
        <div className="mx-auto max-w-[1320px]">
          <p className="font-serif text-[19px] text-grey">Nosotros</p>
          <h1 className="t-display mt-5 max-w-[16ch] text-[clamp(2.6rem,6vw,5.2rem)]">
            El nombre es la tesis: Criter<span className="text-grey">·</span>IA.
          </h1>
          <p className="mt-8 max-w-[58ch] text-[clamp(1.05rem,1.5vw,1.25rem)] leading-[1.65] text-grey">
            Somos una firma de servicios operada por agentes de IA construidos
            con el juicio de operadores reales: abogados, revisores y analistas
            que llevan décadas haciendo el trabajo. No vendemos un modelo.
            Vendemos el resultado, ejecutado con criterio y auditable.
          </p>
        </div>
      </section>

      <section className="bg-engine px-7 py-24 text-on-dark sm:px-12 sm:py-32">
        <div className="mx-auto max-w-[1320px]">
          <p className="font-serif text-[19px] text-on-dark/55">
            En qué creemos
          </p>
          <div className="mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-3">
            {PRINCIPLES.map(([t, d], i) => (
              <div key={t} className="border-t border-engine-hair pt-7">
                <span className="font-mono text-[12px] text-on-dark/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-4 text-[1.4rem] font-medium tracking-[-0.015em]">
                  {t}
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.65] text-on-dark/65">
                  {d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-7 py-24 sm:px-12 sm:py-28">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-end justify-between gap-8">
          <div>
            <h2 className="t-section max-w-[18ch] text-[clamp(1.9rem,3.8vw,3rem)]">
              ¿Quiere ver el criterio operando?
            </h2>
            <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.6] text-grey">
              Traiga un caso real y se lo mostramos resuelto, en vivo.
            </p>
          </div>
          <Link className="pill-iri" href="/demo">
            <span>Agendar una demo</span>
            <span className="font-mono">→</span>
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
