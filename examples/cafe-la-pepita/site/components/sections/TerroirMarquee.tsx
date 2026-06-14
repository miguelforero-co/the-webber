"use client";

/* TERROIR MARQUEE — the one allowed loop (motion.md §2; Madre steal #6).
   A single slow band of origin facts on parchment, Geist Mono ink, thin ink
   rules above/below. Pure CSS: one track + an aria-hidden duplicate translated
   -50% for a seamless wrap. 60s linear (the marquee exception to --ease-geo),
   pauses on hover. Under prefers-reduced-motion the loop is killed and a single
   centered line is shown. No client JS needed. */

const FACTS = [
  "CAFÉ DE UNA SOLA FINCA",
  "SAN GIL",
  "SANTANDER",
  "1.800 M",
  "LAVADO",
  "SECADO AL SOL",
  "COSECHA SELECCIONADA A MANO",
];

function Track({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <span className="marquee-track mono" aria-hidden={ariaHidden || undefined}>
      {FACTS.map((fact, i) => (
        <span className="marquee-item" key={i}>
          {fact}
          <span className="marquee-sep" aria-hidden="true">
            ·
          </span>
        </span>
      ))}
    </span>
  );
}

export default function TerroirMarquee() {
  return (
    <section className="terroir" aria-label="Datos de origen">
      {/* moving band (decorative repetition) */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-inner">
          <Track />
          <Track ariaHidden />
        </div>
      </div>

      {/* accessible static reading of the same facts, one centered line */}
      <p className="marquee-static mono">{FACTS.join(" · ")}</p>

      <style jsx>{`
        .terroir {
          padding-block: var(--s-3);
          background: var(--parchment);
          border-top: 1px solid rgba(14, 42, 59, 0.2);
          border-bottom: 1px solid rgba(14, 42, 59, 0.2);
          overflow: hidden;
        }
        .marquee {
          display: flex;
          width: 100%;
        }
        .marquee-inner {
          display: flex;
          width: max-content;
          flex: none;
          animation: terroir-scroll 60s linear infinite;
        }
        .marquee:hover .marquee-inner,
        .marquee:focus-within .marquee-inner {
          animation-play-state: paused;
        }
        .marquee-track {
          display: flex;
          flex: none;
          align-items: center;
          color: var(--ink);
          white-space: nowrap;
        }
        .marquee-item {
          display: inline-flex;
          align-items: center;
        }
        .marquee-sep {
          display: inline-block;
          padding-inline: var(--s-3);
          color: var(--mist);
        }
        @keyframes terroir-scroll {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        /* the accessible line is the visible content only when motion is off */
        .marquee-static {
          display: none;
          text-align: center;
          color: var(--ink);
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee {
            display: none;
          }
          .marquee-static {
            display: block;
          }
        }
      `}</style>
    </section>
  );
}
