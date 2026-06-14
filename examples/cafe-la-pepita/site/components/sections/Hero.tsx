"use client";

/* HERO — the signature move (direction.md: type-as-landscape; motion.md §1).
   Three stacked layers: plate → "LA PEPITA" → foreground re-print masked to the
   bottom band, so the name sits INSIDE the landscape and parallaxes against it. */

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, CustomEase);
/* THE curve (motion.md) — registered once, used as "geo" everywhere */
if (!CustomEase.get("geo")) CustomEase.create("geo", "0.25,0,0,1");

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // entrance (motion.md §1): meta rises 16px, 500ms, 150ms after plate
      gsap.from(".hero-meta", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        delay: 0.15,
        ease: "geo",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=100%",
          scrub: true,
          pin: true,
        },
        defaults: { ease: "none" },
      });
      tl.to(".hero-plate", { yPercent: -4 }, 0)
        .to(".hero-title", { yPercent: -12, scale: 1.04 }, 0)
        .to(".hero-fg", { yPercent: -18 }, 0)
        .fromTo(".hero-meta", { opacity: 1 }, { opacity: 0, duration: 0.3, immediateRender: false }, 0.7);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="hero" aria-label="Café La Pepita — finca en San Gil, Santander">
      <img className="hero-plate" src="/images/plate-hero.jpg" alt="" aria-hidden="true" />

      <h1 className="hero-title display">LA PEPITA</h1>

      {/* foreground re-print: same plate, masked to the bottom band, above the type */}
      <img className="hero-fg" src="/images/plate-hero.jpg" alt="" aria-hidden="true" />

      <div className="hero-grad" aria-hidden="true" />

      <div className="hero-meta">
        <p className="caption hero-kicker">Café de una sola finca</p>
        <p className="mono hero-terroir">SAN GIL · SANTANDER · 1.800 M</p>
        <Link href="/producto" className="caption action hero-cta">
          Conocer el café
        </Link>
      </div>

      <style jsx>{`
        .hero {
          position: relative;
          height: 100vh;
          overflow: hidden;
          background: var(--field-bean);
        }
        .hero-plate,
        .hero-fg {
          position: absolute;
          inset: -6% 0;
          width: 100%;
          height: 112%;
          object-fit: cover;
        }
        .hero-plate { z-index: 1; }
        .hero-title {
          position: absolute;
          z-index: 2;
          left: 50%;
          top: 49%;
          transform: translate(-50%, -50%);
          font-size: var(--text-hero);
          color: var(--parchment);
          white-space: nowrap;
          letter-spacing: 0.01em;
        }
        .hero-fg {
          z-index: 3;
          -webkit-mask-image: linear-gradient(to top, black 0%, black 14%, transparent 30%);
          mask-image: linear-gradient(to top, black 0%, black 14%, transparent 30%);
        }
        .hero-grad {
          position: absolute;
          inset: 0;
          z-index: 4;
          background: var(--photo-grad);
          opacity: 0.55;
          pointer-events: none;
        }
        .hero-meta {
          position: absolute;
          z-index: 5;
          left: var(--gutter);
          bottom: var(--s-8);
          color: var(--parchment);
          display: flex;
          flex-direction: column;
          gap: var(--s-2);
        }
        .hero-kicker { color: var(--parchment); }
        .hero-terroir { color: var(--mist); }
        .hero-cta { width: fit-content; }
        @media (max-width: 720px) {
          .hero-title { top: 45%; }
          .hero-meta { bottom: var(--s-6); }
        }
      `}</style>
    </section>
  );
}
