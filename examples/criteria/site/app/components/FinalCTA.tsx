"use client";

import dynamic from "next/dynamic";
import { Reveal } from "./Reveal";
import DemoForm from "./DemoForm";

const CriterionField = dynamic(() => import("./CriterionField"), { ssr: false });

export default function FinalCTA() {
  return (
    <section
      id="demo"
      className="relative overflow-hidden bg-engine px-7 py-36 text-on-dark sm:px-12 sm:py-44"
    >
      <CriterionField className="absolute inset-0 z-0 opacity-70" />
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{ background: "radial-gradient(120% 100% at 50% 60%, rgba(12,14,22,0.55), rgba(12,14,22,0.92) 75%)" }}
      />
      <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-x-16 gap-y-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <Reveal>
            <h2 className="t-display text-[clamp(2.4rem,5.5vw,4.6rem)] max-w-[16ch] text-on-dark">
              Usted lo necesita. Nosotros lo sabemos hacer.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-7 max-w-[44ch] text-[clamp(1.05rem,1.5vw,1.25rem)] leading-[1.55] text-on-dark/70">
              Cuéntenos qué necesita resolver. Le mostramos el agente con criterio
              haciéndolo, en una demo. Treinta minutos, con un caso suyo.
            </p>
          </Reveal>
        </div>
        {/* the demo FORM lives here — every "Agendar una demo" on the home lands on it (Miguel §13) */}
        <Reveal delay={0.1} className="min-w-0">
          <DemoForm />
        </Reveal>
      </div>
    </section>
  );
}
