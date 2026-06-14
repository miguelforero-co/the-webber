import type { Metadata } from "next";
import "./buttons.css";

export const metadata: Metadata = {
  title: "Lab — 10 botones — Criteria",
  robots: { index: false },
};

/**
 * Button lab (Miguel): 10 metallic/gradient CTA options. Compact 5×2 grid so the
 * whole set fits one screenshot without scroll; each cell stacks a light swatch
 * over a dark one so every button reads on both grounds (no ugly split seam).
 */

const OPTIONS: [string, string, string][] = [
  ["01", "Perla", "btn-perla"],
  ["02", "Cromo líquido", "btn-cromo"],
  ["03", "Iridiscente pleno", "btn-pleno"],
  ["04", "Anillo", "btn-anillo"],
  ["05", "Metal cepillado", "btn-cepillado"],
  ["06", "Vidrio líquido", "btn-vidrio"],
  ["07", "Cap 3D", "btn-cap"],
  ["08", "Sheen viajero", "btn-sheen"],
  ["09", "Bisel fino", "btn-bisel"],
  ["10", "Engine glow", "btn-glow"],
];

export default function BotonesLab() {
  return (
    <main className="min-h-screen bg-linen px-7 py-8 text-ink sm:px-10">
      <div className="mx-auto max-w-[1340px]">
        <div className="flex items-baseline justify-between border-b border-hair pb-4">
          <h1 className="font-serif text-[26px] tracking-[-0.01em]">
            Lab de botones — 10 opciones metálicas.
          </h1>
          <p className="font-mono text-[12px] text-grey/70">
            fondo claro | oscuro · hover y motion en vivo
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-5">
          {OPTIONS.map(([n, name, cls]) => (
            <div key={n}>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-[11px] text-grey/60">{n}</span>
                <h2 className="font-serif text-[16px] leading-tight">{name}</h2>
              </div>
              <div className="mt-2 overflow-hidden rounded-xl border border-hair">
                <div className="swatch-light flex items-center justify-center px-3 py-5">
                  <button className={`btn-base ${cls}`}>
                    <span>Agendar demo</span>
                    <span className="btn-arrow">→</span>
                  </button>
                </div>
                <div className="swatch-dark flex items-center justify-center px-3 py-5">
                  <button className={`btn-base ${cls} is-dark`}>
                    <span>Agendar demo</span>
                    <span className="btn-arrow">→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
