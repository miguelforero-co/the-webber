"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./Reveal";

/**
 * The icon set ships CUT OUT (rembg birefnet, normalized to one scale on an
 * 800px canvas) and floats loose on the engine ground — never a cropped
 * rectangle in a box (Miguel, CALIBRATION §13). Idle float stolen from
 * semaloop.com's agent-float keyframes.
 */
const AGENTS = [
  { key: "LEGAL", img: "legal-cut", title: "Due diligence y revisión contractual", line: "Revisa, marca riesgos y resume con criterio jurídico." },
  { key: "FISCAL", img: "fiscal-cut", title: "Declaración de renta y revisoría", line: "Cierra cifras y arma estados con el rigor de un revisor." },
  { key: "DATA", img: "data-cut", title: "Análisis de datos", line: "De la pregunta de negocio al hallazgo, no al gráfico vacío." },
  { key: "DISEÑO", img: "diseno-cut", title: "Construcción de sitios web", line: "El Estudio: este sitio lo opera un agente con criterio." },
  { key: "OPERACIONES", img: "operaciones-cut", title: "Operaciones de gente", line: "Procesos repetibles ejecutados sin bajar el estándar." },
  { key: "RIESGO", img: "riesgo-cut", title: "Riesgo y cumplimiento", line: "Vigila el umbral y avisa antes de que se cruce." },
];

export default function AgentCatalogue() {
  return (
    <section id="agentes" className="relative overflow-hidden bg-engine px-7 py-28 text-on-dark sm:px-12 sm:py-36">
      {/* cool-white glow pooling behind the specimens (authkit glow, never purple) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 50% at 50% 70%, rgba(186,207,247,0.07) 0%, rgba(186,207,247,0) 70%)",
        }}
      />
      <div className="relative mx-auto max-w-[1320px]">
        <Reveal>
          <p className="font-serif text-[19px] text-on-dark/55">El catálogo</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="t-section mt-5 max-w-[24ch] text-[clamp(2.2rem,5vw,4rem)]">
            Agentes certificados, catalogados por industria.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-7 max-w-[56ch] text-[clamp(1rem,1.4vw,1.18rem)] leading-[1.6] text-on-dark/65">
            Cada agente se nombra como un espécimen del catálogo. El corchete es
            la marca; el nodo lleno, el criterio cumplido.
          </p>
        </Reveal>

        <ul className="mt-20 grid gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
          {AGENTS.map((a, i) => (
            <Reveal as="li" key={a.key} delay={(i % 3) * 0.07} className="group">
              {/* static presentation — Miguel ronda 4: no float, no hover interaction */}
              <div className="relative mx-auto w-[min(78%,260px)]">
                {/* ground shadow so the cutout sits IN the chamber, not on it */}
                <div
                  className="absolute inset-x-[12%] bottom-[2%] h-[10%] rounded-[50%] opacity-60 blur-xl"
                  style={{ background: "rgba(0,0,0,0.55)" }}
                />
                <Image
                  src={`/agents/${a.img}.png`}
                  alt={`Agente ${a.key} de Criteria — objeto iridiscente del catálogo`}
                  width={800}
                  height={800}
                  sizes="(max-width:640px) 70vw, 260px"
                  className="h-auto w-full drop-shadow-[0_18px_36px_rgba(91,134,240,0.18)]"
                />
              </div>
              <div className="mt-7 font-mono text-[13px] text-on-dark/85">
                criteria<span className="text-on-dark/40">[</span>
                <span className="shimmer-text" style={{ "--shimmer-fg": "#E9ECF2", "--shimmer-hi": "#FFFFFF" } as React.CSSProperties}>
                  {a.key}
                </span>
                <span className="text-on-dark/40">]</span>
              </div>
              <h3 className="mt-2 text-[1.15rem] font-medium leading-snug tracking-[-0.01em]">
                {a.title}
              </h3>
              <p className="mt-1.5 max-w-[36ch] text-[14.5px] leading-[1.5] text-on-dark/60">{a.line}</p>
              <Link
                href="/demo"
                className="mt-4 inline-flex items-center gap-1.5 font-serif text-[16.5px] text-on-dark/60 transition-colors hover:text-on-dark"
              >
                Verlo operando <span aria-hidden>→</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
