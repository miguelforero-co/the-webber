"use client";

import { Reveal } from "./Reveal";

const STEPS = [
  ["Entrevistamos al operador", "Sesiones con quienes ejecutan el trabajo: dónde dudan, qué verifican, cuándo paran."],
  ["Tangibilizamos el criterio", "Ese juicio se vuelve reglas, umbrales y excepciones: el estándar, escrito."],
  ["Entrenamos contra casos reales", "El agente practica sobre expedientes reales, no sintéticos."],
  ["Certificamos y medimos", "Se audita contra el operador. Si pasa el umbral, opera. Si no, vuelve al banco."],
];

export default function HowWeBuild() {
  return (
    <section id="como" className="bg-linen px-7 py-28 text-ink sm:px-12 sm:py-36">
      <div className="mx-auto grid max-w-[1320px] gap-x-16 gap-y-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <p className="font-mono text-[12.5px] text-grey">Cómo construimos un agente con criterio</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="t-section mt-5 max-w-[16ch] text-[clamp(2.2rem,4.5vw,3.6rem)]">
              El criterio no se entrena. Se entrevista.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-[44ch] text-[1.05rem] leading-[1.6] text-grey">
              Un modelo aprende patrones. Un operador sabe cuándo el patrón no
              aplica. Nuestro trabajo es capturar ese cuándo.
            </p>
          </Reveal>
        </div>

        <ol className="flex flex-col">
          {STEPS.map(([t, d], i) => (
            <Reveal as="li" key={t as string} delay={i * 0.06} className="flex gap-7 border-t border-hair py-8 first:border-t-0 first:pt-0">
              <span className="font-mono text-[12px] text-grey/70">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-[1.45rem] font-medium tracking-[-0.015em]">{t}</h3>
                <p className="mt-3 max-w-[52ch] text-[16px] leading-[1.6] text-grey">{d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
