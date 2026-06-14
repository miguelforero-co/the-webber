"use client";

/* PRODUCT SECTION (home) — the commerce entry that funnels to /producto.
   Brightland steal: the packaging lineup is ~60% of the composition, copy the
   minority column (packaging-led conviction). Devoción steal: with one
   flagship, the homepage CTA is NARRATIVE — it LINKS to the PDP, it does not
   add to cart ("add" belongs once, on /producto). Gold fires once, on the
   action (action-only law). The CTA reuses the Configurator's `.add` visual
   language verbatim — gold fill, field-ground text, 0 radius — so the home and
   the PDP speak the same commerce dialect. Plate reveal per motion.md §3:
   scale 1.06→1.0 + opacity, once. */

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, CustomEase);
/* THE curve (motion.md) — registered once, shared name across sections */
if (!CustomEase.get("geo")) CustomEase.create("geo", "0.25,0,0,1");

export default function ProductSection() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // Plate (the lineup): scale 1.06→1.0 + opacity, once (motion.md §3)
      gsap.from(".prod-plate", {
        scale: 1.06,
        opacity: 0,
        duration: 0.5,
        ease: "geo",
        scrollTrigger: { trigger: ".prod-plate", start: "top 85%" },
      });
      // Copy column rises 24px / --dur-reveal, 80ms stagger (entrances only)
      gsap.from(".prod-copy > *", {
        y: 24,
        opacity: 0,
        duration: 0.5,
        ease: "geo",
        stagger: 0.08,
        scrollTrigger: { trigger: ".prod-copy", start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="cafe" className="prod" aria-label="El café">
      <div className="container prod-grid">
        {/* Brightland: packaging is ~60% of the composition */}
        <figure className="prod-plate">
          <img
            src="/images/lineup.jpg"
            alt="Las tres presentaciones de Café La Pepita: cuarto, media y una libra"
          />
        </figure>

        <div className="prod-copy">
          <p className="caption prod-kicker">El café</p>
          <h2 className="display prod-title">
            Un solo café. Dos moliendas. Tres tamaños.
          </h2>
          <p className="prod-body">
            No hay catálogo que recorrer. Hay una cosecha, empacada en azul
            cuando va en grano y en marrón cuando va molida. Usted elige la
            molienda y el tamaño; el empaque responde.
          </p>
          <Link href="/producto" className="prod-cta">
            Configurar el café
          </Link>
          <p className="mono prod-from">DESDE $28.000 COP</p>
        </div>
      </div>

      <style jsx>{`
        .prod {
          background: var(--parchment);
          color: var(--ink);
          padding-block: var(--s-chapter);
        }
        .prod-grid {
          display: grid;
          /* ~60/40 — packaging-led (Brightland) */
          grid-template-columns: 1.5fr 1fr;
          gap: var(--s-12);
          align-items: center;
        }
        .prod-plate {
          margin: 0;
        }
        .prod-plate img {
          width: 100%;
          height: auto;
          object-fit: cover;
        }
        .prod-copy {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: var(--s-3);
          max-width: 32ch;
        }
        .prod-kicker {
          color: var(--ink);
          opacity: 0.6;
        }
        .prod-title {
          font-size: var(--text-chapter);
          line-height: 1.05;
          color: var(--ink);
        }
        .prod-body {
          font-size: var(--text-body);
          line-height: 1.6;
          color: var(--ink);
          opacity: 0.82;
          margin-top: var(--s-1);
        }
        /* CTA — Configurator .add language verbatim; it LINKS (Devoción:
           home CTA is narrative, never add-to-cart). Gold = action (law). */
        .prod-cta {
          display: inline-block;
          margin-top: var(--s-2);
          padding: var(--s-2) var(--s-4);
          background: var(--gold);
          color: var(--field-ground);
          font-weight: 500;
          border-radius: 0;
          transition: filter var(--dur-micro) var(--ease-geo);
        }
        .prod-cta:hover {
          filter: brightness(0.92);
        }
        .prod-from {
          color: var(--ink);
          opacity: 0.55;
          margin-top: var(--s-1);
        }
        @media (max-width: 880px) {
          .prod-grid {
            grid-template-columns: 1fr;
            gap: var(--s-8);
          }
          .prod-copy {
            max-width: none;
          }
        }
      `}</style>
    </section>
  );
}
