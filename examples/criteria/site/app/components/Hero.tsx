"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";

const HeroField = dynamic(() => import("./HeroField"), { ssr: false });

const AGENTS = ["LEGAL", "FISCAL", "DATA", "DISEÑO", "OPERACIONES", "RIESGO"];

/* taito.ai house easing (code-theft, verbatim): easeOutQuint-ish */
const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

/* Word-stagger headline — stolen technique: taito.ai hero
   (words masked in overflow-hidden spans, translateY(105%) → 0) */
function WordReveal({
  text,
  className,
  baseDelay = 0.12,
}: {
  text: string;
  className?: string;
  baseDelay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        // pb/-mb compensation keeps descenders (g, j) unclipped inside the mask
        <span key={`${w}-${i}`} className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.45, ease: EASE, delay: baseDelay + i * 0.05 }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden bg-linen text-ink">
      {/* iridescent bloom — animated chroma pooling at the horizon, under the dots */}
      <div className="hero-bloom pointer-events-none absolute inset-0 z-0" />

      {/* the living matter — full bleed, interactive, no boxed image */}
      <HeroField className="absolute inset-0 z-0" />

      {/* grain — stolen verbatim: clarasight.com feTurbulence overlay */}
      <div className="grain pointer-events-none absolute inset-0 z-[1]" />

      {/* legibility scrim where the type lives — linen, not glass */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(62% 52% at 50% 40%, rgba(242,241,236,0.74) 0%, rgba(242,241,236,0.28) 52%, rgba(242,241,236,0) 74%)",
        }}
      />

      {/* fold — type over matter, CENTERED (Miguel, 2026-06-12); pt clears the fixed nav */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-7 pb-12 pt-24 text-center sm:px-12">
        <motion.p
          className="font-serif text-[19px] text-grey"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.06 }}
        >
          Servicios operados por agentes con criterio
        </motion.p>
        <h1 className="t-display mt-5 max-w-[14ch] text-[clamp(3.2rem,9vw,7.4rem)] text-ink">
          <WordReveal text="Inteligencia con criterio." />
        </h1>
        {/* subhead carries its own soft linen halo so the texture quiets behind it (Miguel §13) */}
        <motion.p
          className="mt-7 max-w-[48ch] rounded-2xl text-[clamp(1.05rem,1.6vw,1.3rem)] leading-[1.55] text-grey"
          style={{
            textShadow: "0 0 18px rgba(242,241,236,0.95), 0 0 36px rgba(242,241,236,0.85)",
          }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.42 }}
        >
          Servicios legales, contables y de datos ejecutados por agentes
          construidos con el juicio de operadores reales, no con el default de
          un modelo. Más rápido. Con criterio.
        </motion.p>
        <motion.div
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.52 }}
        >
          <a className="pill-iri" href="#demo">
            <span>Agendar una demo</span>
            <span className="font-mono">→</span>
          </a>
          <a
            className="inline-flex items-center rounded-full border border-hair bg-linen/60 px-6 py-4 text-[15px] font-medium text-ink backdrop-blur-[2px] transition-colors hover:border-ink/40"
            href="#agentes"
          >
            Ver los agentes
          </a>
        </motion.div>
      </div>

      {/* bottom fade — the hero dissolves into the next section's ground;
          no grey band (Miguel ronda 5). Lineage: augen's hero bottom-fade. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[34%]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(242,241,236,0) 0%, rgba(242,241,236,0.65) 55%, #F2F1EC 100%)",
        }}
      />

      {/* agent ticker — rotates OVER the faded hero, no bar behind it */}
      <motion.div
        className="relative z-10 pt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.7 }}
      >
        {/* tracks carry 6 repeats so ultra-wide screens never see an empty gap (Miguel §13) */}
        <div className="marquee" style={{ "--marquee-speed": "78s", "--marquee-gap": "0.9rem" } as React.CSSProperties}>
          {[0, 1].map((copy) => (
            <div className="marquee-track" key={copy} aria-hidden={copy === 1}>
              {Array.from({ length: 6 }, () => AGENTS).flat().map((a, i) => (
                <span
                  key={`${a}-${i}`}
                  className="whitespace-nowrap rounded-full border border-hair bg-[#fbfaf7] px-4 py-2 font-mono text-[12.5px] text-ink/80"
                  style={{
                    boxShadow:
                      "0 1px 1px rgba(0,0,0,0.03), 0 8px 22px -10px rgba(60,70,110,0.25), inset 0 1px 0 rgba(255,255,255,0.9)",
                  }}
                >
                  criteria<span className="text-grey/60">[</span>
                  {a}
                  <span className="text-grey/60">]</span>
                  <span className="ml-2 inline-block h-[7px] w-[7px] rounded-full align-middle" style={{ background: "linear-gradient(135deg,#8FB6F7,#5B86F0)", boxShadow: "0 0 6px rgba(143,182,247,0.8)" }} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
