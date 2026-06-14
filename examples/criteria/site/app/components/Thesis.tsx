"use client";

import { motion } from "motion/react";
import { Reveal } from "./Reveal";

/**
 * Model-vs-criterion vignette — Miguel's illustration language (his references,
 * 2026-06-12): a floating UI card over a grainy living gradient, with an agent
 * chip caption. Built in code so it stays crisp; ground = .illo-ground.
 */
function ModelVignette() {
  return (
    <div className="illo-ground flex aspect-[4/3] w-full items-center justify-center rounded-3xl p-7 sm:p-10">
      {/* floating review card */}
      <motion.div
        className="relative z-10 w-full max-w-[360px] rounded-2xl bg-white/95 p-5 shadow-[0_24px_60px_-20px_rgba(22,19,16,0.35)]"
        initial={{ opacity: 0, y: 16, scale: 1.02 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] text-grey/80">
            contrato_serie_b.pdf
          </span>
          <span className="font-mono text-[10.5px] text-grey/50">cláusula 14.2</span>
        </div>

        {/* the model predicts: pattern continues */}
        <div className="mt-4 rounded-lg border border-hair/70 p-3.5">
          <p className="font-mono text-[10.5px] text-grey/60">un modelo predice</p>
          <div className="mt-2.5 flex items-center gap-1.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className="h-2 w-8 rounded-full bg-hair"
                style={{ opacity: 1 - i * 0.16 }}
              />
            ))}
            <span className="font-mono text-[11px] text-grey/45">…</span>
          </div>
        </div>

        {/* the operator decides: judgment cuts */}
        <div className="mt-2.5 rounded-lg border border-ink/15 bg-linen p-3.5">
          <p className="font-mono text-[10.5px] text-grey/70">un operador decide</p>
          <div className="mt-2.5 flex items-center gap-2">
            <span className="h-2 w-8 rounded-full bg-ink/80" />
            <span className="h-2 w-8 rounded-full bg-ink/80" />
            <span
              className="inline-flex h-5 items-center rounded px-1.5 font-mono text-[10px] text-white"
              style={{ background: "#161310" }}
            >
              riesgo: detener
            </span>
          </div>
          <p className="mt-2.5 text-[12px] leading-[1.45] text-grey">
            La indemnidad no tiene tope. Un junior la pasa; el operador la marca.
          </p>
        </div>
      </motion.div>

      {/* agent chip caption — his reference: "Let me pull up…" pill */}
      <motion.div
        className="absolute bottom-7 left-1/2 z-10 flex max-w-[92%] -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white/92 py-2 pl-2 pr-4 shadow-[0_10px_30px_-12px_rgba(22,19,16,0.4)]"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.25 }}
      >
        <span
          className="inline-block h-5 w-5 rounded-full"
          style={{ background: "linear-gradient(135deg,#B9A8EC,#5B86F0,#EC9BC6)" }}
        />
        <span className="font-mono text-[11.5px] text-ink/85">
          criteria<span className="text-grey/50">[</span>LEGAL
          <span className="text-grey/50">]</span> marcó la cláusula
        </span>
      </motion.div>
    </div>
  );
}

export default function Thesis() {
  return (
    <section className="bg-linen px-7 py-28 text-ink sm:px-12 sm:py-36">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="min-w-0">
            <Reveal>
              <p className="font-serif text-[19px] text-grey">Lo que un modelo no tiene</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="t-section mt-5 max-w-[20ch] text-[clamp(2.2rem,5vw,4rem)]">
                Un modelo predice. Un operador con criterio decide.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-[60ch] text-[clamp(1.05rem,1.5vw,1.25rem)] leading-[1.6] text-grey">
                Cada agente de Criteria no se construye con el default de un LLM. Se
                construye con research exhaustivo y entrevistas a operadores reales de
                cada industria, hasta tangibilizar su juicio en un sistema que opera a
                calidad casi-certificada. Contratás el resultado, no el modelo.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="min-w-0">
            <ModelVignette />
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-hair bg-hair sm:grid-cols-3">
          {[
            ["01", "Research de operadores", "Entrevistamos y observamos a quienes hacen el trabajo todos los días."],
            ["02", "Criterio tangibilizado", "Convertimos ese juicio en reglas, límites y decisiones que el agente ejecuta."],
            ["03", "Operación certificable", "El agente opera, se mide y se audita contra el estándar del operador."],
          ].map(([n, t, d], i) => (
            <Reveal as="div" key={n} delay={0.08 * i} className="bg-linen p-8">
              <span className="font-mono text-[12px] text-grey/70">{n}</span>
              <h3 className="mt-5 text-[1.35rem] font-medium tracking-[-0.01em]">{t}</h3>
              <p className="mt-3 text-[15px] leading-[1.55] text-grey">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
