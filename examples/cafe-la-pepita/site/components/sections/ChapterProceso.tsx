"use client";

/* CHAPTER PROCESO — field-bean dark chapter (direction.md: dark hosts story;
   To'ak alternating dark/parchment rhythm, steal #5). The icon system carries
   the process; icons are STATIC — they appear with an 80ms stagger and draw
   NOTHING (motion.md §3). Gold does NOT fire here (action-only law). */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, CustomEase);
/* THE curve (motion.md) — registered once, shared name with Hero */
if (!CustomEase.get("geo")) CustomEase.create("geo", "0.25,0,0,1");

/* The four process steps — brand/icons/ inlined below, keyed by `icon`.
   Facts are documented estate fact (brief gate: no coffee-theory). */
const STEPS = [
  { n: "01", icon: "hand", name: "RECOLECCIÓN A MANO", fact: "Solo cereza madura. Pasada por pasada." },
  { n: "02", icon: "washed", name: "LAVADO EN FINCA", fact: "Beneficio propio desde 1968." },
  { n: "03", icon: "sun", name: "SECADO AL SOL", fact: "Camas elevadas. El clima decide los días." },
  { n: "04", icon: "roast", name: "TOSTIÓN CALIBRADA", fact: "Perfil medio. El origen manda." },
] as const;

/* Hand-drawn brand icons inlined verbatim from brand/icons/ — geometry NEVER
   modified, stroke swapped to currentColor (set to --parchment on the row),
   1.6px miter/square preserved. */
function Icon({ name }: { name: (typeof STEPS)[number]["icon"] }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "square" as const,
    strokeLinejoin: "miter" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "hand": // hand-picked.svg — a hand reaching to a single cherry on a branch
      return (
        <svg {...common}>
          <path d="M3 21 L3 15 L5 13 L6 14 L6 11 L7.5 11 L7.5 14 L9 14 L9 12 L10.5 12 L10.5 15 L10.5 21" />
          <line x1="13" y1="4" x2="13" y2="11" />
          <path d="M13 8 L17 6" />
          <circle cx="18.5" cy="5.2" r="2.3" />
        </svg>
      );
    case "washed": // washed-process.svg — seed inside a wet-mill tank, two flow lines
      return (
        <svg {...common}>
          <path d="M4 4 L4 18 Q4 20 6 20 L18 20 Q20 20 20 18 L20 4" />
          <ellipse cx="12" cy="13" rx="3.2" ry="4.2" />
          <line x1="12" y1="9.5" x2="12" y2="16.5" />
          <path d="M5 7 Q8 9 11 7 T17 7" />
        </svg>
      );
    case "sun": // sun-dried.svg — sun above a raised drying bed with seed rows
      return (
        <svg {...common}>
          <circle cx="12" cy="7" r="3.2" />
          <line x1="12" y1="1.5" x2="12" y2="2.8" />
          <line x1="6.5" y1="7" x2="5.2" y2="7" />
          <line x1="17.5" y1="7" x2="18.8" y2="7" />
          <line x1="8.1" y1="3.1" x2="7.2" y2="2.2" />
          <line x1="15.9" y1="3.1" x2="16.8" y2="2.2" />
          <line x1="3" y1="18" x2="21" y2="18" />
          <line x1="5" y1="18" x2="5" y2="21" />
          <line x1="19" y1="18" x2="19" y2="21" />
          <line x1="6" y1="15.5" x2="9" y2="15.5" />
          <line x1="11" y1="15.5" x2="14" y2="15.5" />
          <line x1="16" y1="15.5" x2="18" y2="15.5" />
        </svg>
      );
    case "roast": // roast-level.svg — graduated scale of three seeds, light→dark fill.
      // Source uses raw #0E2A3B fill + #F2EAD8 stroke; remapped to tokens so the
      // graduated fill stays legible on the field-bean ground (parchment seeds,
      // dark notch). Geometry untouched.
      return (
        <svg {...common}>
          <ellipse cx="5" cy="12" rx="2.4" ry="3.4" />
          <line x1="5" y1="9" x2="5" y2="15" />
          <ellipse cx="12" cy="12" rx="2.4" ry="3.4" fill="currentColor" fillOpacity={0.45} />
          <line x1="12" y1="9" x2="12" y2="15" />
          <ellipse cx="19" cy="12" rx="2.4" ry="3.4" fill="currentColor" />
          <line x1="19" y1="9" x2="19" y2="15" stroke="var(--field-bean)" />
        </svg>
      );
  }
}

export default function ChapterProceso() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // Title rises 24px / --dur-reveal at 30% visibility (motion.md §3)
      gsap.from(".proc-head > *", {
        y: 24,
        opacity: 0,
        duration: 0.5,
        ease: "geo",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      // Icons/facts stagger 80ms apart, static — no draw (motion.md §3)
      gsap.from(".proc-step", {
        y: 24,
        opacity: 0,
        duration: 0.5,
        ease: "geo",
        stagger: 0.08,
        scrollTrigger: { trigger: ".proc-grid", start: "top 80%" },
      });
      // Plate: scale 1.06→1.0 + opacity, once (motion.md §3)
      gsap.from(".proc-plate", {
        scale: 1.06,
        opacity: 0,
        duration: 0.5,
        ease: "geo",
        scrollTrigger: { trigger: ".proc-plate", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="proceso" className="proc" aria-label="El proceso">
      <div className="container">
        <div className="proc-head">
          <p className="caption proc-kicker">El proceso</p>
          <h2 className="display proc-title">Lavado. Secado al sol. Nada más.</h2>
        </div>

        <ol className="proc-grid">
          {STEPS.map((s) => (
            <li key={s.n} className="proc-step">
              <span className="proc-icon">
                <Icon name={s.icon} />
              </span>
              <span className="mono proc-num">{s.n}</span>
              <h3 className="proc-name">{s.name}</h3>
              <p className="proc-fact">{s.fact}</p>
            </li>
          ))}
        </ol>

        <figure className="proc-plate">
          <img
            src="/images/plate-proceso.jpg"
            alt="Secado de café al sol en camas elevadas de la finca"
          />
        </figure>
      </div>

      <style jsx>{`
        .proc {
          background: var(--field-bean);
          color: var(--parchment);
          padding-block: var(--s-chapter);
        }
        .proc-head {
          display: flex;
          flex-direction: column;
          gap: var(--s-3);
          max-width: 22ch;
        }
        .proc-kicker {
          color: var(--mist);
        }
        .proc-title {
          font-size: var(--text-chapter);
          line-height: 1.05;
          color: var(--parchment);
        }
        .proc-grid {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--s-6) var(--s-4);
          margin-top: var(--s-12);
        }
        .proc-step {
          display: grid;
          grid-template-columns: auto 1fr;
          grid-template-areas:
            "icon num"
            "name name"
            "fact fact";
          align-items: center;
          gap: var(--s-2);
          border-top: 1px solid var(--mist);
          padding-top: var(--s-3);
        }
        .proc-icon {
          grid-area: icon;
          color: var(--parchment);
          display: inline-flex;
        }
        .proc-num {
          grid-area: num;
          color: var(--mist);
          justify-self: end;
        }
        .proc-name {
          grid-area: name;
          font-size: var(--text-h4);
          line-height: 1.3;
          font-weight: 500;
          color: var(--parchment);
          margin-top: var(--s-2);
        }
        .proc-fact {
          grid-area: fact;
          color: var(--mist);
          font-size: var(--text-body);
          line-height: 1.6;
        }
        .proc-plate {
          margin-top: var(--s-12);
        }
        .proc-plate img {
          width: 100%;
          height: auto;
          object-fit: cover;
        }
        @media (max-width: 720px) {
          .proc-grid {
            grid-template-columns: repeat(2, 1fr);
            margin-top: var(--s-8);
          }
        }
      `}</style>
    </section>
  );
}
