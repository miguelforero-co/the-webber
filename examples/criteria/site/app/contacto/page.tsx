import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Contacto — Criteria",
  description: "Hablemos. Respondemos en menos de un día hábil.",
};

const CHANNELS = [
  ["Demos y nuevos clientes", "hola@criteria.co", "mailto:hola@criteria.co"],
  ["Firmas e integraciones", "firmas@criteria.co", "mailto:firmas@criteria.co"],
  ["Prensa", "prensa@criteria.co", "mailto:prensa@criteria.co"],
] as const;

export default function ContactoPage() {
  return (
    <main className="bg-linen text-ink">
      <SiteNav />
      <section className="px-7 pb-28 pt-36 sm:px-12">
        <div className="mx-auto max-w-[1320px]">
          <p className="font-serif text-[19px] text-grey">Contacto</p>
          <h1 className="t-display mt-5 max-w-[14ch] text-[clamp(2.6rem,6vw,5.2rem)]">
            Hablemos.
          </h1>
          <p className="mt-7 max-w-[48ch] text-[clamp(1.02rem,1.45vw,1.2rem)] leading-[1.6] text-grey">
            Respondemos en menos de un día hábil. Si lo suyo es ver el agente
            trabajando, vaya directo a{" "}
            <Link href="/demo" className="underline decoration-hair underline-offset-4 transition-colors hover:decoration-ink">
              la demo
            </Link>
            .
          </p>

          <ul className="mt-14 max-w-[720px]">
            {CHANNELS.map(([label, mail, href]) => (
              <li
                key={mail}
                className="flex flex-wrap items-baseline justify-between gap-3 border-t border-hair py-6 last:border-b"
              >
                <span className="text-[15.5px] text-grey">{label}</span>
                <a
                  className="font-mono text-[15px] text-ink transition-colors hover:text-grey"
                  href={href}
                >
                  {mail}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-14">
            <Link className="pill-iri" href="/demo">
              <span>Agendar una demo</span>
              <span className="font-mono">→</span>
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
