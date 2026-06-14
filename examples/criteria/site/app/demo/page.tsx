import type { Metadata } from "next";
import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import DemoForm from "../components/DemoForm";

export const metadata: Metadata = {
  title: "Agendar una demo — Criteria",
  description:
    "Cuéntenos qué necesita resolver y le mostramos el agente con criterio haciéndolo, en vivo.",
};

const PROOF = [
  ["72%", "menos horas-operador en el primer pase"],
  ["14h", "promedio de entrega de un due diligence"],
  ["99.4%", "concordancia con el operador certificador"],
];

export default function DemoPage() {
  return (
    <main className="bg-linen text-ink">
      <SiteNav />
      <section className="px-7 pb-28 pt-36 sm:px-12">
        <div className="mx-auto grid max-w-[1320px] gap-x-16 gap-y-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-serif text-[19px] text-grey">La demo</p>
            <h1 className="t-display mt-5 max-w-[14ch] text-[clamp(2.6rem,5.5vw,4.6rem)]">
              No es una demo. Es el trabajo, hecho.
            </h1>
            <p className="mt-7 max-w-[48ch] text-[clamp(1.02rem,1.45vw,1.2rem)] leading-[1.6] text-grey">
              Traiga un caso real: un contrato, un cierre, una pregunta de
              datos. Véalo resuelto por el agente, con el razonamiento a la
              vista. Treinta minutos.
            </p>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-hair pt-8">
              {PROOF.map(([n, d]) => (
                <div key={n}>
                  <dt className="sr-only">{d}</dt>
                  <dd className="font-mono text-[clamp(1.4rem,2.6vw,2rem)] text-ink">
                    {n}
                  </dd>
                  <dd className="mt-2 text-[13.5px] leading-[1.45] text-grey">
                    {d}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <DemoForm />
        </div>
      </section>
      <Footer />
    </main>
  );
}
