"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Wordmark from "./Wordmark";

// Every link resolves to a real page or section — dead links are a ratified tell.
const COLS = [
  [
    "Agentes",
    [
      ["criteria[LEGAL]", "/#agentes"],
      ["criteria[FISCAL]", "/#agentes"],
      ["criteria[DATA]", "/#agentes"],
      ["criteria[DISEÑO]", "/#agentes"],
      ["criteria[OPERACIONES]", "/#agentes"],
      ["criteria[RIESGO]", "/#agentes"],
    ],
  ],
  [
    "Compañía",
    [
      ["Cómo construimos", "/#como"],
      ["Nosotros", "/nosotros"],
      ["Contacto", "/contacto"],
    ],
  ],
  [
    "Modelos",
    [
      ["Contratar el resultado", "/demo"],
      ["Armar un agente", "/contacto"],
      ["Alquilar un agente", "/contacto"],
    ],
  ],
] as const;

export default function Footer() {
  const pathname = usePathname();
  const demoHref = pathname === "/" ? "#demo" : "/demo";
  return (
    <footer className="overflow-hidden bg-engine px-7 pt-20 text-on-dark sm:px-12">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-12 border-b border-engine-hair pb-16 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <p className="max-w-[34ch] text-[15px] leading-[1.6] text-on-dark/55">
              Servicios operados por agentes con criterio. IA con el juicio de
              operadores reales.
            </p>
            <a
              href={demoHref}
              className="pill-iri pill-iri-dark mt-8 !py-3 !text-[15px]"
            >
              <span>Agendar una demo</span>
              <span className="font-mono">→</span>
            </a>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLS.map(([title, items]) => (
              <div key={title as string}>
                <h4 className="font-serif text-[17px] text-on-dark/55">
                  {title}
                </h4>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {(items as readonly (readonly [string, string])[]).map(
                    ([label, href]) => (
                      <li key={label}>
                        <Link
                          className={`text-[14.5px] text-on-dark/70 transition-colors hover:text-on-dark ${
                            label.startsWith("criteria[")
                              ? "font-mono text-[13px]"
                              : ""
                          }`}
                          href={href}
                        >
                          {label}
                        </Link>
                      </li>
                    )
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-7 font-mono text-[12px] text-on-dark/45">
          <span>© 2026 Criteria · IA con criterio</span>
          <span className="flex items-center gap-4">
            <span>
              <b className="font-medium text-on-dark/80">ES</b> · EN
            </span>
            <a
              className="transition-colors hover:text-on-dark"
              href="mailto:hola@criteria.co"
            >
              hola@criteria.co
            </a>
          </span>
        </div>

        {/* brand-scale deployment — the identity is SEEN (Miguel, CALIBRATION §13) */}
        <div className="mt-14 pb-2" aria-hidden="true">
          <Wordmark className="h-auto w-full text-on-dark/[0.92]" />
        </div>
      </div>
    </footer>
  );
}
