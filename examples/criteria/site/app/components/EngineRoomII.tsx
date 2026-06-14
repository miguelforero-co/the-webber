"use client";

import { Reveal } from "./Reveal";

// Product-UI as proof (authkit/medusa): a real-feeling agent interface, built in-page (cifra pattern).
export default function EngineRoomII() {
  return (
    <section className="bg-engine px-7 py-28 text-on-dark sm:px-12 sm:py-36">
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <p className="font-mono text-[12.5px] text-on-dark/45">El agente operando</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="t-section mt-5 max-w-[22ch] text-[clamp(2.2rem,5vw,3.8rem)] text-on-dark">
            No es una demo. Es el trabajo, hecho.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 overflow-hidden rounded-2xl border border-engine-hair bg-engine-surface">
            {/* window chrome */}
            <div className="flex items-center gap-3 border-b border-engine-hair px-5 py-3.5 font-mono text-[12px] text-on-dark/45">
              <span className="flex gap-1.5">
                <i className="h-2.5 w-2.5 rounded-full bg-on-dark/15" />
                <i className="h-2.5 w-2.5 rounded-full bg-on-dark/15" />
                <i className="h-2.5 w-2.5 rounded-full bg-on-dark/15" />
              </span>
              <span className="ml-3">criteria[LEGAL] · due diligence · Proyecto Andes</span>
              <span className="ml-auto inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: "#5b86f0" }} />
                operando
              </span>
            </div>
            <div className="grid lg:grid-cols-[1fr_1.4fr]">
              {/* checklist */}
              <div className="border-engine-hair p-6 lg:border-r">
                {[
                  ["Cláusulas de cambio de control", "12 marcadas", true],
                  ["Indemnidades sin tope", "3 marcadas", true],
                  ["Vencimientos < 90 días", "7 marcadas", true],
                  ["Garantías cruzadas", "revisando…", false],
                ].map(([t, c, done]) => (
                  <div key={t as string} className="flex items-center gap-3 border-b border-engine-hair/60 py-3.5 last:border-0">
                    <span
                      className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px]"
                      style={{ background: done ? "#5b86f0" : "transparent", border: done ? "none" : "1px solid #3a4356" }}
                    >
                      {done ? <span className="text-[10px] text-engine">✓</span> : null}
                    </span>
                    <span className="text-[14px] text-on-dark/85">{t}</span>
                    <span className="ml-auto font-mono text-[12px] text-on-dark/45">{c}</span>
                  </div>
                ))}
              </div>
              {/* finding */}
              <div className="p-6">
                <p className="font-mono text-[11px] text-on-dark/40">hallazgo · prioridad alta</p>
                <p className="mt-3 text-[15px] leading-[1.6] text-on-dark/85">
                  La cláusula 14.2 transfiere el control sin consentimiento previo
                  del acreedor. En 9 de 11 contratos comparables del sector esto se
                  negoció con un derecho de veto. <span className="text-on-dark">Recomiendo marcarla.</span>
                </p>
                <div className="mt-5 flex flex-wrap gap-2 font-mono text-[12px]">
                  <span className="rounded-md border border-engine-hair px-3 py-1.5 text-on-dark/70">14.2 · cambio de control</span>
                  <span className="rounded-md border border-engine-hair px-3 py-1.5 text-on-dark/70">9/11 comparables</span>
                  <span className="rounded-md px-3 py-1.5 text-engine" style={{ background: "#e9ecf2" }}>criterio aplicado</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
