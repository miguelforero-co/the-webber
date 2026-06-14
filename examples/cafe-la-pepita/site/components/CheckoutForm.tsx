"use client";

import Link from "next/link";
import css from "styled-jsx/css";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { GRINDS, SIZES, formatCop } from "@/lib/product";

const FIELDS: { name: string; label: string; type: string; autoComplete: string }[] = [
  { name: "nombre", label: "Nombre", type: "text", autoComplete: "name" },
  { name: "correo", label: "Correo", type: "email", autoComplete: "email" },
  { name: "direccion", label: "Dirección", type: "text", autoComplete: "street-address" },
  { name: "ciudad", label: "Ciudad", type: "text", autoComplete: "address-level2" },
  { name: "departamento", label: "Departamento", type: "text", autoComplete: "address-level1" },
  { name: "telefono", label: "Teléfono", type: "tel", autoComplete: "tel" },
];

export default function CheckoutForm() {
  const { items, setQty, remove, clear } = useCart();
  const [confirmed, setConfirmed] = useState(false);
  const total = items.reduce((t, it) => t + SIZES[it.size].priceCop * it.qty, 0);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clear();
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <section className="state" aria-label="Pedido registrado">
        <p className="state-kicker caption">Demostración</p>
        <h1 className="display state-title">PEDIDO REGISTRADO</h1>
        <p className="mono state-line">
          ESTE ES UN PEDIDO DE DEMOSTRACIÓN — NINGÚN COBRO FUE REALIZADO
        </p>
        <Link href="/" className="action state-back caption">
          Volver al inicio
        </Link>
        <style jsx>{styles}</style>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="state" aria-label="Carrito vacío">
        <p className="state-kicker caption">Caja</p>
        <h1 className="display state-title">EL CARRITO ESTÁ VACÍO</h1>
        <p className="state-body">No hay artículos para finalizar.</p>
        <Link href="/producto" className="action state-back caption">
          Ir al café
        </Link>
        <style jsx>{styles}</style>
      </section>
    );
  }

  return (
    <div className="checkout">
      <header className="ck-head">
        <p className="caption ck-kicker">Caja</p>
        <h1 className="display ck-title">FINALIZAR PEDIDO</h1>
      </header>

      <div className="ck-grid">
        <form className="ck-form" onSubmit={onSubmit} aria-label="Datos de envío" noValidate={false}>
          <fieldset className="ck-fields">
            <legend className="caption ck-legend">Datos de envío</legend>
            {FIELDS.map((f) => (
              <div className="field" key={f.name}>
                <label className="caption field-label" htmlFor={`f-${f.name}`}>
                  {f.label}
                </label>
                <input
                  id={`f-${f.name}`}
                  name={f.name}
                  type={f.type}
                  autoComplete={f.autoComplete}
                  required
                  aria-required="true"
                  className="field-input"
                />
              </div>
            ))}
          </fieldset>

          <p className="notice" role="note">
            Demostración. El pago en línea se habilita después de la revisión de diseño.
          </p>

          <button type="submit" className="submit">
            Confirmar pedido (demo)
          </button>
        </form>

        <aside className="ck-summary" aria-label="Resumen del pedido">
          <p className="caption summary-kicker">Resumen</p>
          <ul className="summary-list">
            {items.map((it, i) => (
              <li key={`${it.grind}-${it.size}`} className="summary-row">
                <div className="summary-info">
                  <p className="summary-name">Café La Pepita</p>
                  <p className="mono summary-meta">
                    {GRINDS[it.grind].label} · {SIZES[it.size].label} · {SIZES[it.size].grams}
                  </p>
                  <div className="controls" role="group" aria-label="Cantidad">
                    <button type="button" aria-label="Restar uno" onClick={() => setQty(i, it.qty - 1)}>
                      −
                    </button>
                    <span aria-live="polite">{it.qty}</span>
                    <button type="button" aria-label="Sumar uno" onClick={() => setQty(i, it.qty + 1)}>
                      +
                    </button>
                    <button type="button" className="caption rm" onClick={() => remove(i)}>
                      Quitar
                    </button>
                  </div>
                </div>
                <p className="summary-price">{formatCop(SIZES[it.size].priceCop * it.qty)}</p>
              </li>
            ))}
          </ul>

          <div className="totals">
            <div className="total-line">
              <span className="caption">Subtotal</span>
              <span className="summary-price">{formatCop(total)}</span>
            </div>
            <div className="total-line">
              <span className="caption">Envío</span>
              <span className="mono shipping">ENVÍO NACIONAL · POR CONFIRMAR</span>
            </div>
            <div className="total-line total-grand">
              <span className="caption">Total</span>
              <span className="summary-price">{formatCop(total)}</span>
            </div>
          </div>
        </aside>
      </div>

      <style jsx>{styles}</style>
    </div>
  );
}

const styles = css`
    .checkout {
      max-width: var(--container);
      margin-inline: auto;
      padding-inline: var(--gutter);
    }
    .ck-head {
      margin-bottom: var(--s-8);
    }
    .ck-kicker {
      color: var(--mist);
      margin-bottom: var(--s-2);
    }
    .ck-title {
      font-size: var(--text-section);
    }
    .ck-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: var(--s-8);
      align-items: start;
    }
    @media (min-width: 880px) {
      .ck-grid {
        grid-template-columns: 1.1fr 0.9fr;
        gap: var(--s-12);
      }
    }

    /* LEFT — form */
    .ck-fields {
      border: none;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--s-3);
    }
    .ck-legend {
      grid-column: 1 / -1;
      color: var(--mist);
      margin-bottom: var(--s-1);
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: var(--s-1);
    }
    .field:nth-child(2),
    .field:nth-child(4) {
      grid-column: 1 / -1;
    }
    @media (max-width: 540px) {
      .ck-fields {
        grid-template-columns: 1fr;
      }
      .field {
        grid-column: 1 / -1;
      }
    }
    .field-label {
      color: var(--ink);
    }
    .field-input {
      width: 100%;
      padding: var(--s-2);
      background: var(--parchment);
      color: var(--ink);
      border: 1px solid var(--ink);
      border-radius: 4px;
      font: inherit;
      transition: background var(--dur-micro) var(--ease-geo);
    }
    .field-input:focus-visible {
      background: var(--parchment-2);
      outline: 1px solid var(--gold);
      outline-offset: 2px;
    }

    .notice {
      margin-top: var(--s-4);
      padding: var(--s-3);
      background: var(--field-bean);
      color: var(--parchment);
      border-radius: 0;
      line-height: 1.6;
    }

    .submit {
      margin-top: var(--s-4);
      width: 100%;
      padding: var(--s-3);
      background: var(--gold);
      color: var(--field-ground);
      font-weight: 500;
      text-align: center;
      border-radius: 0;
      transition: filter var(--dur-micro) var(--ease-geo);
    }
    .submit:hover {
      filter: brightness(0.92);
    }

    /* RIGHT — summary */
    .ck-summary {
      background: var(--parchment-2);
      padding: var(--s-4);
    }
    .summary-kicker {
      color: var(--mist);
      margin-bottom: var(--s-3);
    }
    .summary-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: var(--s-3);
    }
    .summary-row {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: var(--s-2);
      padding-bottom: var(--s-3);
      border-bottom: 1px solid rgba(14, 42, 59, 0.18);
    }
    .summary-name {
      font-weight: 500;
    }
    .summary-meta {
      color: var(--field-bean);
      opacity: 0.7;
      margin-top: 2px;
    }
    .controls {
      display: flex;
      align-items: center;
      gap: var(--s-2);
      margin-top: var(--s-2);
    }
    .controls button {
      width: 24px;
      height: 24px;
      border: 1px solid var(--ink);
      transition: color var(--dur-micro) var(--ease-geo),
        border-color var(--dur-micro) var(--ease-geo);
    }
    .controls button:hover {
      border-color: var(--gold);
      color: var(--gold);
    }
    .rm {
      width: auto;
      border: none;
      color: var(--mist);
      margin-left: var(--s-1);
    }
    .rm:hover {
      color: var(--gold);
    }
    .summary-price {
      font-size: var(--text-price);
      font-weight: 500;
    }
    .totals {
      margin-top: var(--s-4);
      padding-top: var(--s-4);
      border-top: 1px solid rgba(14, 42, 59, 0.18);
      display: flex;
      flex-direction: column;
      gap: var(--s-2);
    }
    .total-line {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
    }
    .total-line .caption {
      color: var(--mist);
    }
    .shipping {
      color: var(--mist);
    }
    .total-grand {
      margin-top: var(--s-2);
      padding-top: var(--s-3);
      border-top: 1px solid rgba(14, 42, 59, 0.18);
    }
    .total-grand .caption {
      color: var(--ink);
    }

    /* empty + confirmation states */
    .state {
      max-width: var(--container);
      margin-inline: auto;
      padding-inline: var(--gutter);
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: var(--s-3);
    }
    .state-kicker {
      color: var(--mist);
    }
    .state-title {
      font-size: var(--text-section);
    }
    .state-line {
      color: var(--field-bean);
      max-width: 52ch;
    }
    .state-body {
      color: var(--ink);
      opacity: 0.8;
    }
    .state-back {
      margin-top: var(--s-3);
    }
  `;
