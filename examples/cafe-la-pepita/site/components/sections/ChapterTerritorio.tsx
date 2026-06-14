"use client";

/* CHAPTER · TERRITORIO — dark origin chapter (direction.md: field-bean = origin
   ground; To'ak cooler-dark = place/mythology). motion.md §3: the dark ground
   dissolves in via scroll-linked opacity across ~60vh; title rises 24px/500ms at
   30% visibility; facts stagger 80ms; the wide plate scales 1.06→1.0 once.
   Voice: third-person museum label, numbers where adjectives would go (Devoción). */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, CustomEase);
/* THE curve (motion.md) — Hero registers it first; register defensively. */
if (!CustomEase.get("geo")) CustomEase.create("geo", "0.25,0,0,1");

const FACTS = [
  { figure: "1.800 M", label: "ALTITUD" },
  { figure: "06°33′ N · 73°08′ O", label: "COORDENADAS" },
  { figure: "UNA SOLA FINCA", label: "ORIGEN" },
];

export default function ChapterTerritorio() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // Ground is SOLID (senior decision after capture review): scrubbed ground
      // opacity proved fragile in static rendering. Dissolve lives in content.

      // Title rises 24px / 500ms at 30% visibility.
      gsap.from(".terr-title", {
        y: 24,
        opacity: 0,
        duration: 0.5,
        ease: "geo",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });

      // Facts stagger 80ms apart (max 5 items — documentary, static).
      gsap.from(".terr-fact", {
        y: 24,
        opacity: 0,
        duration: 0.5,
        ease: "geo",
        stagger: 0.08,
        scrollTrigger: { trigger: ".terr-facts", start: "top 80%" },
      });

      // The wide plate: scale 1.06→1.0 + opacity 0→1, once.
      gsap.fromTo(
        ".terr-plate-img",
        { scale: 1.06, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "geo",
          scrollTrigger: { trigger: ".terr-plate", start: "top 75%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="territorio" className="terr" aria-labelledby="terr-title">
      {/* dark origin ground — dissolves in over the parchment beneath */}
      <div className="terr-ground" aria-hidden="true" />

      <div className="container terr-inner">
        <p className="caption terr-kicker">El territorio</p>

        <h2 id="terr-title" className="display terr-title">
          Una finca, una montaña
        </h2>

        <p className="terr-body">
          Café La Pepita se cultiva en una sola finca sobre la cordillera
          oriental, en San Gil, Santander. A 1.800 metros, la niebla baja antes
          que el sol y el grano madura despacio. No hay mezclas: lo que sale de
          esta montaña es lo que llega a la bolsa.
        </p>

        <dl className="terr-facts">
          {FACTS.map((f) => (
            <div className="terr-fact" key={f.label}>
              <dt className="mono terr-figure">{f.figure}</dt>
              <dd className="caption terr-label">{f.label}</dd>
            </div>
          ))}
        </dl>

        <figure className="terr-plate">
          <img
            className="terr-plate-img"
            src="/images/plate-territorio.jpg"
            alt="Vista aérea de la finca La Pepita en la cordillera de Santander"
          />
        </figure>
      </div>

      <style jsx>{`
        .terr {
          position: relative;
          padding-block: var(--s-chapter);
          color: var(--parchment);
          /* no background here: the ground layer below carries it so it can
             dissolve in over the preceding parchment section (motion.md §3) */
          overflow: hidden;
        }
        .terr-ground {
          position: absolute;
          inset: 0;
          z-index: 0;
          background: var(--field-bean);
        }
        .terr-inner {
          position: relative;
          z-index: 1;
        }
        .terr-kicker {
          color: var(--mist);
          margin-bottom: var(--s-4);
        }
        .terr-title {
          font-size: var(--text-chapter);
          line-height: 1.05;
          color: var(--parchment);
          max-width: 18ch;
        }
        .terr-body {
          margin-top: var(--s-6);
          max-width: 52ch;
          color: var(--parchment);
          /* body never animates (motion.md) */
        }
        .terr-facts {
          margin-top: var(--s-12);
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: var(--s-6);
          border-top: 1px solid var(--mist);
          padding-top: var(--s-6);
        }
        .terr-figure {
          color: var(--parchment); /* figures in parchment — gold is action-only */
          font-size: var(--text-body);
          line-height: 1.3;
        }
        .terr-label {
          color: var(--mist);
          margin-top: var(--s-1);
        }
        .terr-plate {
          margin-top: var(--s-12);
        }
        .terr-plate-img {
          width: 100%;
          height: auto;
        }
        @media (max-width: 720px) {
          .terr-facts {
            grid-template-columns: 1fr;
            gap: var(--s-4);
          }
        }
      `}</style>
    </section>
  );
}
