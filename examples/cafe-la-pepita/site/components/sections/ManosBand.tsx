"use client";

/* MANOS BAND — the founder/family band on parchment, placed after the product
   configurator (Devoción/Brightland: human face + signature as trust device,
   AFTER purchase intent). 2-col: portrait-ratio plate left (~45%), family copy
   right with a hand-drawn signature flourish under it (Brightland founder
   signature pattern). Third-person family voice (direction.md). Gold fires
   nowhere here — ink only.

   motion.md §8: image reveals clip-path inset(0 0 12% 0 → 0) + opacity at
   --dur-reveal; the signature line draws via stroke-dashoffset 800ms AFTER the
   image settles (the one drawn flourish, earned). Reduced motion: signature
   appears without drawing, image static. */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, CustomEase);
/* THE curve (motion.md) — shared "geo" name, registered once across sections */
if (!CustomEase.get("geo")) CustomEase.create("geo", "0.25,0,0,1");

/* one continuous stroke ~180px wide; a settling underline flourish, not
   calligraphy — a single dip and a small upturn at the tail */
const SIGNATURE_PATH =
  "M2 22 C28 8 54 6 78 16 C100 25 120 30 140 20 C152 14 164 12 178 18";
const SIGNATURE_LEN = 230; // approx path length for dash math

export default function ManosBand() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const plate = root.current?.querySelector<HTMLElement>(".manos-plate");
      const path = root.current?.querySelector<SVGPathElement>(".manos-sign-path");

      if (reduce) {
        // signature appears without drawing; plate static (motion.md reduced)
        if (path) gsap.set(path, { strokeDashoffset: 0 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });

      // image: clip-path inset reveal + opacity, --dur-reveal
      if (plate) {
        tl.fromTo(
          plate,
          { clipPath: "inset(0 0 12% 0)", opacity: 0 },
          { clipPath: "inset(0 0 0% 0)", opacity: 1, duration: 0.5, ease: "geo" }
        );
      }

      // signature draws AFTER the image settles — the one earned flourish, 800ms
      if (path) {
        tl.to(
          path,
          { strokeDashoffset: 0, duration: 0.8, ease: "geo" },
          ">" // begin once the plate reveal has fully completed
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="manos" aria-labelledby="manos-title">
      <div className="manos-grid">
        <figure className="manos-figure">
          <img
            className="manos-plate"
            src="/images/manos.jpg"
            alt="Manos vertiendo café en grano del empaque azul de La Pepita"
            width={900}
            height={1200}
          />
        </figure>

        <div className="manos-body">
          <p className="caption manos-kicker">La familia</p>
          <h2 id="manos-title" className="display manos-title">
            Lo firma la cuarta generación
          </h2>
          <p className="manos-text">
            La finca no tiene gerente. Tiene familia. Cada cosecha sale con el
            nombre de quien la cuidó, como ha sido desde 1934.
          </p>

          <div className="manos-sign">
            <svg
              className="manos-sign-svg"
              width="180"
              height="32"
              viewBox="0 0 180 32"
              fill="none"
              role="presentation"
              aria-hidden="true"
            >
              <path
                className="manos-sign-path"
                d={SIGNATURE_PATH}
                stroke="var(--ink)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="mono manos-sign-caption">Familia Forero · San Gil</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .manos {
          background: var(--parchment);
          padding-block: var(--s-chapter);
          color: var(--ink);
        }
        .manos-grid {
          max-width: var(--container);
          margin-inline: auto;
          padding-inline: var(--gutter);
          display: grid;
          grid-template-columns: 45fr 55fr;
          gap: var(--s-12);
          align-items: center;
        }
        .manos-figure {
          margin: 0;
        }
        .manos-plate {
          width: 100%;
          aspect-ratio: 3 / 4;
          object-fit: cover;
          /* initial state for the reveal; GSAP/reduced-motion resolve it */
          opacity: 0;
          clip-path: inset(0 0 12% 0);
        }

        .manos-kicker {
          color: var(--ink);
          opacity: 0.6;
          margin-bottom: var(--s-3);
        }
        .manos-title {
          font-size: var(--text-chapter);
          line-height: 1.05;
          color: var(--ink);
          margin-bottom: var(--s-4);
        }
        .manos-text {
          font-size: var(--text-body);
          line-height: 1.6;
          color: var(--ink);
          max-width: 46ch;
        }

        .manos-sign {
          margin-top: var(--s-8);
        }
        .manos-sign-svg {
          display: block;
          margin-bottom: var(--s-2);
        }
        .manos-sign-path {
          stroke-dasharray: ${SIGNATURE_LEN};
          stroke-dashoffset: ${SIGNATURE_LEN};
        }
        .manos-sign-caption {
          color: var(--ink);
          opacity: 0.7;
        }

        /* reduced motion: image visible, signature drawn (no animation) */
        @media (prefers-reduced-motion: reduce) {
          .manos-plate {
            opacity: 1;
            clip-path: inset(0 0 0% 0);
          }
          .manos-sign-path {
            stroke-dashoffset: 0;
          }
        }

        /* stacks mobile, image first (spec) */
        @media (max-width: 720px) {
          .manos {
            padding-block: var(--s-12);
          }
          .manos-grid {
            grid-template-columns: 1fr;
            gap: var(--s-8);
          }
        }
      `}</style>
    </section>
  );
}
