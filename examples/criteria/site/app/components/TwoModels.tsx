"use client";

import { Reveal } from "./Reveal";

export default function TwoModels() {
  return (
    <section className="bg-linen px-7 py-28 text-ink sm:px-12 sm:py-36">
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <p className="font-serif text-[19px] text-grey">Dos formas de trabajar con nosotros</p>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-hair bg-hair lg:grid-cols-2">
          {/* primary — services */}
          <Reveal as="div" className="bg-linen p-9 sm:p-12">
            <span className="font-serif text-[17px] text-grey/80">Servicio · lo más común</span>
            <h3 className="t-section mt-5 text-[clamp(1.6rem,2.8vw,2.3rem)]">
              Contratá el resultado.
            </h3>
            <p className="mt-5 max-w-[46ch] text-[1.05rem] leading-[1.6] text-grey">
              Usted necesita el trabajo hecho: un due diligence, una declaración,
              un análisis. Lo hacemos nosotros, operado por el agente con criterio,
              más rápido y auditable. Usted recibe el entregable.
            </p>
            <a className="pill-iri mt-9" href="#demo">
              <span>Agendar una demo</span>
              <span className="font-mono">→</span>
            </a>
          </Reveal>
          {/* secondary — build/rent */}
          <Reveal as="div" delay={0.08} className="bg-linen p-9 sm:p-12">
            <span className="font-serif text-[17px] text-grey/80">Plataforma · para firmas</span>
            <h3 className="t-section mt-5 text-[clamp(1.6rem,2.8vw,2.3rem)]">
              Armá o alquilá tu propio agente.
            </h3>
            <p className="mt-5 max-w-[40ch] text-[16px] leading-[1.6] text-grey">
              Si su firma quiere operar el agente en casa, lo construimos sobre su
              criterio y se lo entregamos. P&amp;L aparte, según el negocio.
            </p>
            <a
              className="mt-8 inline-flex items-center rounded-full border border-hair px-6 py-3.5 text-[15px] font-medium transition-colors hover:border-ink/40"
              href="#demo"
            >
              Hablar de una integración
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
