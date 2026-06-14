"use client";

/* PDP CONFIGURATOR — the commerce signature (direction.md; motion.md §7).
   Grind answers with the pack: blue↔brown 500ms image crossfade (two stacked
   imgs, opacity swap — never a hue filter). Gold underline slides between
   chips. Size = pack scale morph. Prices never animate. */

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { GRINDS, SIZES, formatCop, type Grind, type Size } from "@/lib/product";

const GRIND_ICONS: Record<Grind, React.ReactNode> = {
  grano: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">
      <ellipse cx="12" cy="12" rx="5.5" ry="8" />
      <line x1="12" y1="5" x2="12" y2="19" />
    </svg>
  ),
  molido: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
      <path d="M4 18 Q12 9 20 18 Z" />
      <line x1="3" y1="18" x2="21" y2="18" />
      <circle cx="9" cy="15.5" r="0.5" fill="currentColor" />
      <circle cx="13" cy="14" r="0.5" fill="currentColor" />
      <circle cx="15.5" cy="16" r="0.5" fill="currentColor" />
    </svg>
  ),
};

const ATTRS = [
  { k: "VARIETAL", v: "Typica · lote original" },
  { k: "PROCESO", v: "Lavado · secado al sol" },
  { k: "ALTITUD", v: "1.800 m" },
  { k: "TOSTIÓN", v: "Media · calibrada" },
];

export default function Configurator() {
  const [grind, setGrind] = useState<Grind>("grano");
  const [size, setSize] = useState<Size>("media");
  const add = useCart((s) => s.add);

  return (
    <section className="pdp" aria-label="Configurar Café La Pepita">
      {/* gallery: both packs stacked; opacity answers the grind */}
      <div className="gallery" style={{ background: GRINDS[grind].field }}>
        <div className="pack-stage" style={{ transform: `scale(${SIZES[size].scale})` }}>
          <img
            src="/images/pack-bean.jpg"
            alt="Empaque azul de Café La Pepita en grano"
            style={{ opacity: grind === "grano" ? 1 : 0 }}
          />
          <img
            src="/images/pack-ground.jpg"
            alt="Empaque marrón de Café La Pepita molido"
            style={{ opacity: grind === "molido" ? 1 : 0 }}
          />
        </div>
        <p className="mono gallery-note">{`EL EMPAQUE RESPONDE · ${GRINDS[grind].label.toUpperCase()}`}</p>
      </div>

      {/* panel */}
      <div className="panel">
        <p className="caption kicker">Café de una sola finca</p>
        <h1 className="display title">CAFÉ LA PEPITA</h1>
        <p className="mono terroir">SAN GIL · SANTANDER · 1.800 M</p>

        <fieldset className="group">
          <legend className="caption">Molienda</legend>
          <div className="chips" data-grind={grind}>
            {(Object.keys(GRINDS) as Grind[]).map((g) => (
              <button
                key={g}
                className="chip"
                aria-pressed={grind === g}
                onClick={() => setGrind(g)}
              >
                {GRIND_ICONS[g]}
                {GRINDS[g].label}
              </button>
            ))}
            <span className="slide" aria-hidden="true" />
          </div>
        </fieldset>

        <fieldset className="group">
          <legend className="caption">Tamaño</legend>
          <div className="chips sizes">
            {(Object.keys(SIZES) as Size[]).map((s) => (
              <button
                key={s}
                className="chip"
                aria-pressed={size === s}
                onClick={() => setSize(s)}
              >
                {SIZES[s].label}
                <span className="mono grams">{SIZES[s].grams}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="buy">
          <p className="price" aria-live="polite">
            {formatCop(SIZES[size].priceCop)}
          </p>
          <button className="add" onClick={() => add(grind, size)}>
            Agregar al carrito
          </button>
        </div>

        <dl className="attrs">
          {ATTRS.map((a) => (
            <div key={a.k} className="attr">
              <dt className="mono">{a.k}</dt>
              <dd>{a.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <style jsx>{`
        .pdp {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
          min-height: 100vh;
        }
        .gallery {
          position: relative;
          display: grid;
          place-items: center;
          padding: var(--s-12) var(--s-8);
          transition: background var(--dur-reveal) var(--ease-geo);
        }
        .pack-stage {
          position: relative;
          width: min(440px, 70%);
          aspect-ratio: 1;
          transition: transform var(--dur-ui) var(--ease-geo);
        }
        .pack-stage img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: opacity var(--dur-reveal) var(--ease-geo);
        }
        .gallery-note {
          position: absolute;
          bottom: var(--s-4);
          left: var(--s-4);
          color: var(--mist);
        }
        .panel {
          background: var(--parchment);
          padding: calc(var(--s-12) + var(--s-6)) var(--s-8) var(--s-8);
          display: flex;
          flex-direction: column;
          gap: var(--s-4);
          max-width: 560px;
        }
        .kicker { color: var(--ink); opacity: 0.6; }
        .title { font-size: clamp(40px, 4.5vw, 56px); }
        .terroir { color: var(--ink); opacity: 0.55; }
        .group { border: none; min-width: 0; display: flex; flex-direction: column; gap: var(--s-2); }
        .chips { position: relative; display: flex; flex-wrap: wrap; gap: var(--s-2); }
        .chip {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: var(--s-2) var(--s-3);
          border: 1px solid var(--ink);
          border-radius: 0;
          background: transparent;
          transition: background var(--dur-ui) var(--ease-geo), color var(--dur-ui) var(--ease-geo);
        }
        .chip[aria-pressed="true"] {
          background: var(--ink);
          color: var(--parchment);
          border-bottom: 2px solid var(--gold);
        }
        .chip:hover:not([aria-pressed="true"]) { border-color: var(--gold); }
        .grams { opacity: 0.6; margin-left: 6px; }
        .buy {
          display: flex;
          align-items: center;
          gap: var(--s-4);
          padding-top: var(--s-2);
        }
        .price { font-size: var(--text-price); font-weight: 500; }
        .add {
          padding: var(--s-2) var(--s-4);
          background: var(--gold);
          color: var(--field-ground);
          font-weight: 500;
          border-radius: 0;
          transition: filter var(--dur-micro) var(--ease-geo);
        }
        .add:hover { filter: brightness(0.92); }
        .attrs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--s-3);
          padding-top: var(--s-4);
          border-top: 1px solid color-mix(in srgb, var(--ink) 15%, transparent);
        }
        .attr dt { color: var(--ink); opacity: 0.55; margin-bottom: 2px; }
        @media (max-width: 880px) {
          .pdp { grid-template-columns: 1fr; }
          .gallery { min-height: 64vh; }
          .panel { max-width: none; padding: var(--s-6) var(--gutter); }
        }
      `}</style>
    </section>
  );
}
