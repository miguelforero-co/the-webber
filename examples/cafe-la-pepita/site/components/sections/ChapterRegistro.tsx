"use client";

/* CHAPTER · REGISTRO — the family record on parchment (direction.md: third-person
   museum-label register, Madre voice). A ledger: year (Geist Mono) — entry (body),
   1px ink-15% rules. Title left, ledger right (2-col → stack). motion.md §4:
   rows reveal translateY 12px + opacity, 60ms stagger; each year gets a 150ms
   gold flash-underline as its row settles — the ONLY gold motion outside actions. */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, CustomEase);
/* THE curve (motion.md) — registered once, shared "geo" name with Hero */
if (!CustomEase.get("geo")) CustomEase.create("geo", "0.25,0,0,1");

const RECORD: ReadonlyArray<{ year: string; entry: string }> = [
  {
    year: "1934",
    entry:
      "Pedro Forero siembra los primeros lotes de typica en la ladera norte.",
  },
  {
    year: "1968",
    entry:
      "La finca instala su propio beneficio. El lavado se hace en casa desde entonces.",
  },
  {
    year: "2003",
    entry:
      "La segunda renovación de cafetales. Se conservan las semillas del lote original.",
  },
  {
    year: "2026",
    entry:
      "La cosecha se empaca por primera vez bajo el nombre La Pepita.",
  },
];

export default function ChapterRegistro() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>(".registro-row");

      rows.forEach((row, i) => {
        const flash = row.querySelector(".registro-flash");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: row, start: "top 85%" },
          delay: i * 0.06, // 60ms stagger (motion.md §4)
        });
        // row settles: translateY 12px + opacity
        tl.from(row, { y: 12, opacity: 0, duration: 0.5, ease: "geo" });
        // gold flash-underline on the year, as the row settles (150ms)
        if (flash) {
          tl.fromTo(
            flash,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.15, ease: "geo" },
            "-=0.15"
          );
        }
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="registro"
      aria-labelledby="registro-title"
    >
      <div className="registro-grid">
        <div className="registro-head">
          <p className="caption registro-kicker">El registro</p>
          <h2 id="registro-title" className="display registro-title">
            Cuatro generaciones, un cuaderno
          </h2>
        </div>

        <dl className="registro-ledger">
          {RECORD.map(({ year, entry }) => (
            <div className="registro-row" key={year}>
              <dt className="registro-year">
                <span className="mono registro-year-fig">{year}</span>
                <span className="registro-flash" aria-hidden="true" />
              </dt>
              <dd className="registro-entry">{entry}</dd>
            </div>
          ))}
        </dl>
      </div>

      <style jsx>{`
        .registro {
          background: var(--parchment);
          padding-block: var(--s-chapter);
          color: var(--ink);
        }
        .registro-grid {
          max-width: var(--container);
          margin-inline: auto;
          padding-inline: var(--gutter);
          display: grid;
          grid-template-columns: 5fr 7fr;
          gap: var(--s-12);
          align-items: start;
        }
        .registro-head {
          position: sticky;
          top: var(--s-12);
        }
        .registro-kicker {
          color: var(--ink);
          opacity: 0.6;
          margin-bottom: var(--s-3);
        }
        .registro-title {
          font-size: var(--text-chapter);
          line-height: 1.05;
          color: var(--ink);
        }
        .registro-ledger {
          display: flex;
          flex-direction: column;
        }
        .registro-row {
          display: grid;
          grid-template-columns: auto 1fr;
          column-gap: var(--s-6);
          align-items: baseline;
          padding-block: var(--s-4);
          border-bottom: 1px solid color-mix(in srgb, var(--ink) 15%, transparent);
        }
        .registro-row:first-child {
          border-top: 1px solid color-mix(in srgb, var(--ink) 15%, transparent);
        }
        .registro-year {
          position: relative;
          display: inline-block;
        }
        .registro-year-fig {
          font-size: var(--text-h4);
          line-height: 1.3;
          color: var(--ink);
        }
        /* the only gold outside actions (motion.md grants it) */
        .registro-flash {
          position: absolute;
          left: 0;
          bottom: -4px;
          width: 100%;
          height: 1px;
          background: var(--gold);
          transform: scaleX(0);
          transform-origin: left;
        }
        .registro-entry {
          font-size: var(--text-body);
          line-height: 1.6;
          color: var(--ink);
          max-width: 52ch;
        }

        @media (max-width: 720px) {
          .registro {
            padding-block: var(--s-12);
          }
          .registro-grid {
            grid-template-columns: 1fr;
            gap: var(--s-8);
          }
          .registro-title {
            /* mechanical floor: at 320px the 44px clamp floor exceeds min-content */
            font-size: clamp(30px, 10vw, 44px);
          }
          .registro-head {
            position: static;
          }
          .registro-row {
            grid-template-columns: 1fr;
            row-gap: var(--s-2);
          }
        }
      `}</style>
    </section>
  );
}
