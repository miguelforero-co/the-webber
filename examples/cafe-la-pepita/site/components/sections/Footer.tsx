"use client";

/* FOOTER — field-ground dark bookend (direction.md: warmer dark = commerce/footer,
   To'ak semantic assignment; Onyx dark-footer bookend symmetry with the hero).
   Server component, no client JS. motion.md §9: NO entrance animation — the
   document simply ends. Gold fires ONLY on the isotype seal + link hover (actions).
   Honest scope: no fake social links, no newsletter (gateway/CRM deferred per brief). */

import Link from "next/link";
import Isotype from "@/components/Isotype";

/* Link columns — caption header (mist) + parchment links → gold on hover (.action).
   Anchors point at sections that exist (/#territorio, /#proceso); El registro lands
   on / since the ledger has no standalone route. CONTACTO is honest fact only. */
const COLUMNS = [
  {
    head: "El café",
    links: [
      { label: "Configurar", href: "/producto" },
      { label: "El proceso", href: "/#proceso" },
      { label: "La finca", href: "/#territorio" },
    ],
  },
  {
    head: "La finca",
    links: [
      { label: "El registro", href: "/" },
      { label: "El territorio", href: "/#territorio" },
      { label: "El proceso", href: "/#proceso" },
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="foot" aria-label="Pie de página">
      <div className="container foot-inner">
        {/* Top row — isotype seal (gold) + wordmark line */}
        <div className="foot-seal">
          <span className="foot-mark" aria-hidden="true">
            <Isotype size={32} />
          </span>
          <span className="display foot-word">Café La Pepita</span>
        </div>

        {/* Middle — link columns + honest contact */}
        <div className="foot-cols">
          {COLUMNS.map((col) => (
            <nav key={col.head} className="foot-col" aria-label={col.head}>
              <p className="caption foot-head">{col.head}</p>
              <ul className="foot-list">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="action foot-link">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="foot-col">
            <p className="caption foot-head">Contacto</p>
            <ul className="foot-list">
              <li>
                <a href="mailto:hola@cafelapepita.co" className="action foot-link">
                  hola@cafelapepita.co
                </a>
              </li>
              <li>
                <span className="foot-place">San Gil · Santander</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom — mono record microline + legal */}
        <div className="foot-base">
          <p className="mono foot-record">
            Café de una sola finca · San Gil · Santander · 1.800 m
          </p>
          <p className="mono foot-legal">© 2026 Café La Pepita</p>
        </div>
      </div>

      <style jsx>{`
        .foot {
          background: var(--field-ground);
          color: var(--parchment);
          padding-block: var(--s-8);
        }
        .foot-inner {
          display: flex;
          flex-direction: column;
          gap: var(--s-8);
        }

        /* Top row */
        .foot-seal {
          display: flex;
          align-items: center;
          gap: var(--s-2);
        }
        .foot-mark {
          color: var(--gold);
          display: inline-flex;
        }
        .foot-word {
          font-size: 20px;
          line-height: 0.92;
          color: var(--parchment);
        }
        /* gold is scarce: links rest in parchment; gold only answers the hand */
        .foot-link {
          color: var(--parchment);
        }
        .foot-link:hover,
        .foot-link:focus-visible {
          color: var(--gold);
        }

        /* Middle — columns */
        .foot-cols {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--s-6) var(--s-4);
          padding-block: var(--s-6);
          border-top: 1px solid rgba(242, 234, 216, 0.15);
          border-bottom: 1px solid rgba(242, 234, 216, 0.15);
        }
        .foot-col {
          display: flex;
          flex-direction: column;
          gap: var(--s-3);
        }
        .foot-head {
          color: var(--mist);
        }
        .foot-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: var(--s-2);
        }
        .foot-link {
          color: var(--parchment);
          width: fit-content;
        }
        .foot-place {
          color: var(--mist);
        }

        /* Bottom row */
        .foot-base {
          display: flex;
          justify-content: space-between;
          gap: var(--s-3);
          flex-wrap: wrap;
        }
        .foot-record,
        .foot-legal {
          color: var(--mist);
        }

        @media (max-width: 720px) {
          .foot-cols {
            grid-template-columns: 1fr;
            gap: var(--s-6);
          }
          .foot-base {
            flex-direction: column;
          }
        }
      `}</style>
    </footer>
  );
}
