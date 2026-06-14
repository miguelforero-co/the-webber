"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "@/lib/cart";
import { GRINDS, SIZES, formatCop } from "@/lib/product";

export default function CartDrawer() {
  const { items, open, setOpen, setQty, remove } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);
  const total = items.reduce((t, it) => t + SIZES[it.size].priceCop * it.qty, 0);

  useEffect(() => {
    if (open) closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  return (
    <>
      <div
        className="scrim"
        data-open={open}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <aside
        className="drawer"
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras"
      >
        <div className="head">
          <h2 className="caption">Carrito</h2>
          <button ref={closeRef} className="caption" onClick={() => setOpen(false)}>
            Cerrar
          </button>
        </div>

        {items.length === 0 ? (
          <p className="empty">El carrito está vacío.</p>
        ) : (
          <ul className="list">
            {items.map((it, i) => (
              <li key={`${it.grind}-${it.size}`} className="row" style={{ transitionDelay: `${i * 60}ms` }}>
                <div>
                  <p className="name">Café La Pepita</p>
                  <p className="mono meta">
                    {GRINDS[it.grind].label} · {SIZES[it.size].label} · {SIZES[it.size].grams}
                  </p>
                </div>
                <div className="controls">
                  <button aria-label="Restar uno" onClick={() => setQty(i, it.qty - 1)}>−</button>
                  <span aria-live="polite">{it.qty}</span>
                  <button aria-label="Sumar uno" onClick={() => setQty(i, it.qty + 1)}>+</button>
                </div>
                <p className="price">{formatCop(SIZES[it.size].priceCop * it.qty)}</p>
                <button className="caption rm" onClick={() => remove(i)}>
                  Quitar
                </button>
              </li>
            ))}
          </ul>
        )}

        {items.length > 0 && (
          <div className="foot">
            <p className="caption">Total</p>
            <p className="price">{formatCop(total)}</p>
            <Link href="/checkout" className="cta" onClick={() => setOpen(false)}>
              Finalizar compra
            </Link>
          </div>
        )}

        <style jsx>{`
          .scrim {
            position: fixed;
            inset: 0;
            z-index: 60;
            background: rgba(0, 0, 0, 0.45);
            opacity: 0;
            pointer-events: none;
            transition: opacity var(--dur-ui) var(--ease-geo);
          }
          .scrim[data-open="true"] { opacity: 1; pointer-events: auto; }
          .drawer {
            position: fixed;
            top: 0; right: 0; bottom: 0;
            z-index: 70;
            width: min(420px, 92vw);
            background: var(--field-ground);
            color: var(--parchment);
            padding: var(--s-4);
            display: flex;
            flex-direction: column;
            transform: translateX(100%);
            transition: transform var(--dur-ui) var(--ease-geo);
          }
          .drawer[data-open="true"] { transform: translateX(0); }
          .head { display: flex; justify-content: space-between; margin-bottom: var(--s-4); }
          .head button:hover { color: var(--gold); }
          .empty { color: var(--mist); }
          .list { list-style: none; display: flex; flex-direction: column; gap: var(--s-3); overflow-y: auto; }
          .row {
            display: grid;
            grid-template-columns: 1fr auto;
            gap: var(--s-1) var(--s-2);
            padding-bottom: var(--s-3);
            border-bottom: 1px solid rgba(242, 234, 216, 0.15);
          }
          .name { font-weight: 500; }
          .meta { color: var(--mist); margin-top: 2px; }
          .controls { display: flex; align-items: center; gap: var(--s-2); }
          .controls button { width: 24px; height: 24px; border: 1px solid var(--mist); }
          .controls button:hover { border-color: var(--gold); color: var(--gold); }
          .price { font-size: var(--text-price); font-weight: 500; }
          .rm { color: var(--mist); justify-self: start; }
          .rm:hover { color: var(--gold); }
          .foot { margin-top: auto; padding-top: var(--s-4); border-top: 1px solid rgba(242, 234, 216, 0.15); }
          .cta {
            display: block;
            margin-top: var(--s-3);
            padding: var(--s-2) var(--s-3);
            background: var(--gold);
            color: var(--field-ground);
            text-align: center;
            font-weight: 500;
            transition: filter var(--dur-micro) var(--ease-geo);
          }
          .cta:hover { filter: brightness(0.92); }
        `}</style>
      </aside>
    </>
  );
}
