"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll } from "motion/react";

const CriterionField = dynamic(() => import("./CriterionField"), { ssr: false });

/* taito easing for entries, semaloop ease for UI state changes (code-theft) */
const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

/**
 * El motor — motion storytelling (Miguel, ronda 4): one big product window where
 * criteria[LEGAL] operates a real case, as an auto-playing looped sequence:
 * documento entra → escaneo de cláusulas → razonamiento → hallazgo → veredicto.
 * The criterion field stays behind as atmosphere. Reduced motion: final state, still.
 */

const CHECKLIST = [
  ["Contratos y garantías", "84 docs"],
  ["Estados financieros", "46 docs"],
  ["Laboral y compliance", "38 docs"],
  ["Propiedad intelectual", "32 docs"],
] as const;

/* the findings table populates as the scan advances; it overflows behind a
   bottom fade so the list reads BIGGER than what you see (Miguel ronda 5) */
const FINDINGS = [
  ["Cambio de control sin veto del acreedor", "SPA · cl. 14.2", "alta"],
  ["Indemnidad sin tope agregado", "SPA · cl. 9.1", "alta"],
  ["Garantías cruzadas no reveladas", "Crédito BBV · anexo 4", "alta"],
  ["Vencimientos a < 90 días", "7 contratos", "media"],
  ["No-competencia sin límite geográfico", "Empleo · cl. 22", "media"],
  ["Licencia de marca sin registro", "PI · exp. 11", "media"],
  ["Pasivo laboral contingente", "Laboral · 3 procesos", "baja"],
  ["Cláusulas espejo inconsistentes", "SPA vs. SHA", "baja"],
] as const;

const PRIORITY_STYLE: Record<string, { bg: string; fg: string }> = {
  alta: { bg: "#e9ecf2", fg: "#0c0e16" },
  media: { bg: "rgba(143,182,247,0.18)", fg: "#aebfe8" },
  baja: { bg: "rgba(233,236,242,0.08)", fg: "rgba(233,236,242,0.55)" },
};

const DOC_STACK = ["SPA_v12.pdf", "EEFF_2025.xlsx", "anexos_credito.pdf", "lab_compliance.zip", "+196"];

/* steps: 0 ingest · 1 scanning · 2 first findings · 3 full table · 4 verdict */
const STEP_AT = [0, 1100, 4600, 8400, 11600];
const LOOP_MS = 14600;

function OperationWindow({ reduced }: { reduced: boolean }) {
  const [step, setStep] = useState(reduced ? 4 : 0);
  const [loop, setLoop] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const timers = STEP_AT.map((ms, i) => setTimeout(() => setStep(i), ms));
    const restart = setTimeout(() => {
      setStep(0);
      setLoop((l) => l + 1);
    }, LOOP_MS);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(restart);
    };
  }, [reduced, loop]);

  return (
    <div className="overflow-hidden rounded-2xl border border-engine-hair bg-engine-surface shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)]">
      {/* chrome */}
      <div className="flex items-center gap-3 border-b border-engine-hair px-5 py-3.5 font-mono text-[12px] text-on-dark/45">
        <span className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-on-dark/15" />
          <i className="h-2.5 w-2.5 rounded-full bg-on-dark/15" />
          <i className="h-2.5 w-2.5 rounded-full bg-on-dark/15" />
        </span>
        <span className="ml-3 hidden sm:inline">
          criteria<span className="text-on-dark/30">[</span>LEGAL
          <span className="text-on-dark/30">]</span> · due diligence · Proyecto Andes
        </span>
        <span className="ml-auto inline-flex items-center gap-2">
          <motion.span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: "#5b86f0" }}
            animate={reduced ? {} : { opacity: [1, 0.35, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
          {step < 4 ? "operando" : "criterio aplicado"}
        </span>
      </div>

      <div className="grid lg:grid-cols-[1fr_1.4fr]">
        {/* left: dataroom ingest — fanned card stack (Miguel ronda 5: no single
            contract; a due diligence ingests an entire dataroom) */}
        <div className="border-engine-hair p-6 lg:border-r">
          <div className="relative h-[120px]">
            {DOC_STACK.map((name, i) => (
              <motion.div
                key={`${name}-${loop}`}
                initial={reduced ? false : { opacity: 0, y: 26, rotate: 0 }}
                animate={{
                  opacity: 1,
                  y: i * 5,
                  rotate: (i - 2) * 2.4,
                  transition: { delay: reduced ? 0 : 0.12 + i * 0.16, duration: 0.55, ease: EASE },
                }}
                className="absolute inset-x-0 flex items-center gap-3 rounded-lg border border-engine-hair bg-engine px-4 py-3"
                style={{ zIndex: i, transformOrigin: "50% 120%" }}
              >
                <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-on-dark/50" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M4 1.5h5.5L13 5v9.5H4zM9.5 1.5V5H13" />
                </svg>
                <span className="font-mono text-[12px] text-on-dark/85">{name}</span>
                {i === DOC_STACK.length - 1 && (
                  <span className="ml-auto font-mono text-[11px] text-on-dark/40">dataroom completo</span>
                )}
              </motion.div>
            ))}
          </div>
          <p className="mt-4 font-mono text-[12px] text-on-dark/70">
            dataroom · <span className="text-on-dark">200 documentos</span>
          </p>

          <p className="mt-5 font-mono text-[11px] text-on-dark/40">
            {step < 2 ? "ingiriendo y escaneando…" : "ingesta completa"}
          </p>
          <div className="mt-2">
            {CHECKLIST.map(([t, c], i) => {
              const visible = reduced || step >= 2 || (step >= 1 && i <= (step >= 2 ? 3 : 3));
              const done = reduced || step >= 2;
              return (
                <motion.div
                  key={`${t}-${loop}`}
                  initial={reduced ? false : { opacity: 0, x: -10 }}
                  animate={
                    step >= 1 || reduced
                      ? { opacity: 1, x: 0, transition: { delay: reduced ? 0 : 0.25 + i * 0.55, duration: 0.45, ease: EASE } }
                      : {}
                  }
                  className="flex items-center gap-3 border-b border-engine-hair/60 py-3 last:border-0"
                  style={{ opacity: visible ? undefined : 0 }}
                >
                  <motion.span
                    className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px]"
                    animate={{
                      background: done ? "#5b86f0" : "rgba(0,0,0,0)",
                      borderColor: done ? "rgba(0,0,0,0)" : "#3a4356",
                    }}
                    transition={{ delay: reduced ? 0 : 0.7 + i * 0.55, duration: 0.3 }}
                    style={{ borderWidth: 1, borderStyle: "solid" }}
                  >
                    {done ? <span className="text-[10px] text-engine">✓</span> : null}
                  </motion.span>
                  <span className="text-[13.5px] text-on-dark/85">{t}</span>
                  <span className="ml-auto font-mono text-[11.5px] text-on-dark/45">{c}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* right: findings table — populates as the scan advances, overflows
            behind a bottom fade so it reads larger than the viewport */}
        <div className="flex min-h-[300px] flex-col p-6">
          <div className="flex items-baseline justify-between">
            <p className="font-mono text-[11px] text-on-dark/40">tabla de hallazgos</p>
            <AnimatePresence>
              {(reduced || step >= 2) && (
                <motion.span
                  key={`count-${loop}`}
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="font-mono text-[11px] text-on-dark/55"
                >
                  14 hallazgos · 3 alta
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div
            className="relative mt-3 max-h-[252px] overflow-hidden"
            style={{
              maskImage: "linear-gradient(to bottom, #000 62%, transparent 98%)",
              WebkitMaskImage: "linear-gradient(to bottom, #000 62%, transparent 98%)",
            }}
          >
            <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 border-b border-engine-hair pb-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-on-dark/35">
              <span>hallazgo</span>
              <span>fuente</span>
              <span>relevancia</span>
            </div>
            {FINDINGS.map(([title, src, prio], i) => {
              const show = reduced || (step >= 3 ? true : step >= 2 && i < 3);
              const ps = PRIORITY_STYLE[prio];
              return (
                <AnimatePresence key={`${title}-${loop}`}>
                  {show && (
                    <motion.div
                      initial={reduced ? false : { opacity: 0, y: 10 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { delay: reduced ? 0 : (i % 5) * 0.22, duration: 0.4, ease: EASE },
                      }}
                      className="grid grid-cols-[1fr_auto_auto] items-center gap-x-4 border-b border-engine-hair/50 py-2.5"
                    >
                      <span className="truncate text-[13px] text-on-dark/85">{title}</span>
                      <span className="font-mono text-[11px] text-on-dark/45">{src}</span>
                      <span
                        className="justify-self-end rounded-md px-2 py-0.5 font-mono text-[10.5px]"
                        style={{ background: ps.bg, color: ps.fg }}
                      >
                        {prio}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              );
            })}
          </div>
          <p className="mt-2 font-mono text-[11px] text-on-dark/35">
            {reduced || step >= 3 ? "8 de 14 visibles · desplázate en la demo real" : " "}
          </p>
        </div>
      </div>

      {/* verdict bar */}
      <div className="border-t border-engine-hair px-5 py-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={`verdict-${step >= 4 ? "done" : "run"}-${loop}`}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="flex items-center justify-between font-mono text-[12px]"
          >
            {reduced || step >= 4 ? (
              <>
                <span className="text-on-dark/80">200 documentos · 14 hallazgos · 3 de relevancia alta</span>
                <span className="text-on-dark/45">listo para revisión del socio</span>
              </>
            ) : (
              <>
                <span className="text-on-dark/45">
                  {["ingiriendo el dataroom…", "escaneando 200 documentos…", "aplicando criterio del operador…", "priorizando hallazgos…"][step] ?? ""}
                </span>
                <span className="text-on-dark/30">paso {Math.min(step + 1, 4)} de 4</span>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function EngineRoomField() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const [reduced, setReduced] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "center center"],
  });

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(
    () => scrollYProgress.on("change", (v) => (progressRef.current = v)),
    [scrollYProgress]
  );

  return (
    <section
      ref={sectionRef}
      id="engine"
      className="relative w-full overflow-hidden bg-engine py-24 text-on-dark sm:py-32"
    >
      {/* atmosphere — criterion field resolving with the scroll */}
      <CriterionField className="absolute inset-0 z-0" progressRef={progressRef} />
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 12%, rgba(12,14,22,0.82) 0%, rgba(12,14,22,0.3) 48%, rgba(12,14,22,0.05) 75%)",
        }}
      />
      <div className="grain pointer-events-none absolute inset-0 z-[2]" />

      <div className="relative z-10 mx-auto max-w-[1320px] px-7 sm:px-12">
        <p className="font-serif text-[19px] text-on-dark/55">El motor</p>
        <h2 className="t-section mt-4 max-w-[18ch] text-[clamp(2.2rem,5vw,3.8rem)] text-on-dark">
          Mira el criterio operar.
        </h2>
        <p className="mt-6 max-w-[58ch] text-[clamp(1rem,1.4vw,1.18rem)] leading-[1.6] text-on-dark/65">
          Un contrato real entra. El agente lo escanea, aplica el criterio del
          operador que lo certificó, y entrega hallazgos listos para revisión.
          Así, en loop, todos los días.
        </p>

        <div className="mt-12 lg:px-6">
          <OperationWindow reduced={reduced} />
        </div>
      </div>
    </section>
  );
}
