"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

function CountUp({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !done.current) {
        done.current = true;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) { setV(to); return; }
        const start = performance.now();
        const dur = 900;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          const e = 1 - Math.pow(1 - p, 3);
          setV(to * e);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  const display = Number.isInteger(to) ? Math.round(v).toString() : v.toFixed(1);
  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

const METRICS: [React.ReactNode, string][] = [
  [<CountUp key="1" to={72} suffix="%" />, "menos tiempo por due diligence"],
  [<CountUp key="2" to={14} suffix="h" />, "para cerrar una revisión que tomaba días"],
  [<CountUp key="3" to={99.4} suffix="%" />, "concordancia con el operador certificador"],
  [<CountUp key="4" to={6} suffix="+" />, "industrias en operación"],
];

export default function Proof() {
  return (
    <section className="bg-linen px-7 py-28 text-ink sm:px-12 sm:py-36">
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <p className="font-serif text-[19px] text-grey">La prueba</p>
        </Reveal>
        <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map(([n, label], i) => (
            <Reveal as="div" key={i} delay={i * 0.07}>
              <div className="text-[clamp(2.6rem,5vw,4rem)] font-medium tracking-[-0.03em] tabular-nums">{n}</div>
              <p className="mt-3 max-w-[24ch] text-[15px] leading-[1.45] text-grey">{label}</p>
            </Reveal>
          ))}
        </div>
        {/* testimonial card — Miguel's reference language: photo chip over a quiet
            card, name + role + company explicit (placeholder identity until a real
            client signs off) */}
        <Reveal delay={0.1}>
          <div className="mt-20 grid items-center gap-x-14 gap-y-10 lg:grid-cols-[1.1fr_0.9fr]">
            <blockquote className="max-w-[34ch] text-[clamp(1.5rem,3vw,2.3rem)] font-medium leading-[1.25] tracking-[-0.02em]">
              “Hace en una tarde la revisión que a un junior le toma una semana,
              y marca lo que un junior pasa por alto.”
            </blockquote>
            <div className="relative mx-auto w-full max-w-[400px]">
              <div className="rounded-2xl border border-hair bg-[#fbfaf7] p-6 pt-14 shadow-[0_24px_60px_-26px_rgba(22,19,16,0.3)]">
                <div className="absolute -top-10 left-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/testimonial-portrait.png"
                    alt="Retrato de Mariana Quintero, socia de Quintero & Asociados"
                    className="h-20 w-20 rounded-full border-[3px] border-[#fbfaf7] object-cover shadow-[0_10px_26px_-8px_rgba(22,19,16,0.35)]"
                  />
                </div>
                <p className="text-[1.05rem] font-medium tracking-[-0.01em]">Mariana Quintero</p>
                <p className="mt-1 text-[14px] text-grey">Socia · Quintero &amp; Asociados</p>
                <div className="mt-4 flex items-center justify-between border-t border-hair pt-4">
                  <span className="font-mono text-[12px] text-grey/80">
                    usuaria de criteria<span className="text-grey/50">[</span>LEGAL
                    <span className="text-grey/50">]</span>
                  </span>
                  <span className="font-mono text-[11px] text-grey/55">desde 2026</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
