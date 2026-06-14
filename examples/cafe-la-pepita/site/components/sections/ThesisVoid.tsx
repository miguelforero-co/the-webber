"use client";

/* THESIS VOID — the vast empty statement section (motion.md §6; To'ak steal #4:
   ~900–1000px of breathing holding a single two-sentence thesis, landing by
   contrast after a dense block). Parchment ground, --s-void top AND bottom, one
   statement only, centered, 24ch, set in .display at --text-chapter but ink color.
   No CTA, no image, no decoration.

   Motion: the statement fades+rises 16px across ~40vh of scroll scrub — stillness
   is the move, no parallax. Primary path is CSS scroll-driven animation
   (animation-timeline: view()), 2026 baseline, dependency-free. Where unsupported,
   an IntersectionObserver flips a data-attr to fire the same transition once. */

import { useEffect, useRef } from "react";

export default function ThesisVoid() {
  const lineRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = lineRef.current;
    if (!el) return;

    // Only the fallback path needs JS. If scroll-driven timelines exist, the CSS
    // owns the reveal and we leave the node untouched.
    if (CSS.supports("animation-timeline: view()")) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.shown = "true";
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.shown = "true";
            io.disconnect();
          }
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="void" aria-label="Tesis">
      <p ref={lineRef} className="void-line display">
        El empaque no cuenta una historia. Es el acta de una cosecha.
      </p>

      <style jsx>{`
        .void {
          background: var(--parchment);
          padding-block: var(--s-void);
          padding-inline: var(--gutter);
          display: flex;
          justify-content: center;
        }
        .void-line {
          max-width: 24ch;
          text-align: center;
          font-size: var(--text-chapter);
          line-height: 1.05;
          color: var(--ink);
        }

        /* Primary: scroll-driven scrub. Fades in + rises 16px across ~40vh as the
           line crosses the viewport; no parallax — the line simply settles. */
        @supports (animation-timeline: view()) {
          .void-line {
            opacity: 0;
            transform: translateY(16px);
            animation: void-reveal linear both;
            animation-timeline: view();
            /* enter from when the line is 40vh below center-ish, settle at center */
            animation-range: entry 0% cover 40%;
          }
          @keyframes void-reveal {
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        }

        /* Fallback: IntersectionObserver flips data-shown once. */
        @supports not (animation-timeline: view()) {
          .void-line {
            opacity: 0;
            transform: translateY(16px);
            transition: opacity var(--dur-reveal) var(--ease-geo),
              transform var(--dur-reveal) var(--ease-geo);
          }
          .void-line[data-shown="true"] {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .void-line {
            opacity: 1;
            transform: none;
            animation: none;
            transition: none;
          }
        }

        @media (max-width: 720px) {
          .void {
            padding-block: var(--s-chapter);
          }
        }
      `}</style>
    </section>
  );
}
