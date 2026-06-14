"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";
import Isotype from "./Isotype";

export default function Nav() {
  const { items, setOpen } = useCart();
  const count = items.reduce((n, it) => n + it.qty, 0);
  const onDark = usePathname() === "/"; // hero is photographic; nav sits on it

  return (
    <header className="nav" data-on-dark={onDark}>
      <Link href="/" className="nav-brand" aria-label="Café La Pepita — inicio">
        <Isotype size={22} />
        <span className="display nav-word">LA PEPITA</span>
      </Link>
      <nav aria-label="Principal" className="nav-links caption">
        <Link href="/#territorio">La finca</Link>
        <Link href="/#proceso">El proceso</Link>
        <Link href="/producto">El café</Link>
      </nav>
      <button
        className="caption nav-cart"
        onClick={() => setOpen(true)}
        aria-label={`Abrir carrito, ${count} artículos`}
      >
        Carrito{count > 0 ? ` · ${count}` : ""}
      </button>

      <style jsx>{`
        .nav {
          position: fixed;
          inset: 0 0 auto 0;
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--s-3) var(--gutter);
          color: var(--ink);
        }
        /* off-home the page splits light/dark — the nav gets its own parchment
           bar (La Cabra hairline nav) so it never sits on an unknown ground */
        .nav[data-on-dark="false"] {
          background: var(--parchment);
          border-bottom: 1px solid color-mix(in srgb, var(--ink) 15%, transparent);
        }
        .nav[data-on-dark="true"] {
          color: var(--parchment);
        }
        .nav-brand {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .nav-word {
          font-size: 18px;
          letter-spacing: 0.02em;
        }
        .nav-links {
          display: flex;
          gap: var(--s-4);
        }
        .nav-links a:hover,
        .nav-cart:hover {
          color: var(--gold);
          transition: color var(--dur-micro) var(--ease-geo);
        }
        @media (max-width: 720px) {
          .nav-links {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
