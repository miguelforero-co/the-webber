"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import Wordmark from "./Wordmark";

/* semaloop.com house easing (code-theft): fast attack, snappy rest */
const EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

/**
 * Persistent floating nav (Miguel, CALIBRATION §13): fixed, and once the page
 * scrolls it condenses into a floating capsule widget. Scroll-state animation
 * stolen from semaloop's nav border/height reveal.
 * Every "Agendar demo" lands on the demo FORM: #demo on home, /demo elsewhere.
 */
export default function SiteNav({ dark = false }: { dark?: boolean }) {
  const pathname = usePathname();
  const demoHref = pathname === "/" ? "#demo" : "/demo";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const text = dark && !scrolled ? "text-on-dark" : "text-ink";
  const muted = dark && !scrolled ? "text-on-dark/55" : "text-grey";
  const hover = dark && !scrolled ? "hover:text-on-dark" : "hover:text-ink";

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 sm:px-5">
      <motion.nav
        className={`flex w-full items-center justify-between ${text}`}
        animate={
          scrolled
            ? {
                // numeric px only: framer cannot interpolate min()/vw mixes,
                // which made the condense direction JUMP (Miguel ronda 4, item 1)
                maxWidth: 960,
                marginTop: 12,
                paddingLeft: 20,
                paddingRight: 12,
                paddingTop: 8,
                paddingBottom: 8,
                borderRadius: 999,
                backgroundColor: "rgba(251,250,247,0.82)",
                boxShadow:
                  "0 1px 1px rgba(0,0,0,0.04), 0 16px 44px -16px rgba(22,19,16,0.28), inset 0 1px 0 rgba(255,255,255,0.85)",
              }
            : {
                maxWidth: 1600,
                marginTop: 0,
                paddingLeft: 16,
                paddingRight: 16,
                paddingTop: 18,
                paddingBottom: 18,
                borderRadius: 24,
                backgroundColor: "rgba(251,250,247,0)",
                boxShadow: "0 0 0 rgba(0,0,0,0)",
              }
        }
        transition={{ duration: 0.35, ease: EASE }}
        style={{ backdropFilter: scrolled ? "blur(12px)" : "none" }}
      >
        <Link href="/" aria-label="Criteria — inicio" className="block">
          <Wordmark className={`w-auto transition-all duration-300 ${scrolled ? "h-6" : "h-7 sm:h-9"}`} />
        </Link>
        {/* menu in serif — plays against the principal sans (Miguel ronda 5; pairing from handhold ref) */}
        <div className={`hidden gap-8 font-serif text-[19px] md:flex ${muted}`}>
          <Link className={`transition-colors ${hover}`} href="/#agentes">
            Agentes
          </Link>
          <Link className={`transition-colors ${hover}`} href="/#como">
            Cómo
          </Link>
          <Link className={`transition-colors ${hover}`} href="/nosotros">
            Nosotros
          </Link>
          <Link className={`transition-colors ${hover}`} href="/contacto">
            Contacto
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <span className={`hidden font-mono text-[12px] tracking-wide sm:inline ${muted}`}>
            <b className={`font-medium ${text}`}>ES</b> · EN
          </span>
          <a
            className={`pill-iri whitespace-nowrap !px-4 !py-2.5 !text-sm sm:!px-6 ${dark && !scrolled ? "pill-iri-dark" : ""}`}
            href={demoHref}
          >
            Agendar demo
          </a>
        </div>
      </motion.nav>
    </div>
  );
}
