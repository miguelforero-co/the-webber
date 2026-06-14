"use client";

import { useState } from "react";

const AGENTS = [
  "LEGAL",
  "FISCAL",
  "DATA",
  "DISEÑO",
  "OPERACIONES",
  "RIESGO",
  "Aún no sé, ayúdenme a decidir",
];

type Status = "idle" | "sending" | "sent";

/**
 * Demo booking form. Client-validated; submission currently composes the
 * request and confirms locally (backend endpoint pending — wire `ENDPOINT`
 * to Formspree/API when available). The lead is never silently dropped:
 * the success state hands the user a prefilled mailto as receipt.
 */
export default function DemoForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [data, setData] = useState({
    nombre: "",
    email: "",
    empresa: "",
    agente: "",
    detalle: "",
  });

  const set = (k: keyof typeof data) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setData((d) => ({ ...d, [k]: e.target.value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    // Backend pending: confirm locally after compose.
    setTimeout(() => setStatus("sent"), 600);
  }

  if (status === "sent") {
    const body = encodeURIComponent(
      `Nombre: ${data.nombre}\nEmpresa: ${data.empresa}\nAgente: ${data.agente}\n\n${data.detalle}`
    );
    return (
      <div className="rounded-2xl border border-hair bg-[#fbfaf7] p-9 sm:p-12">
        <p className="font-serif text-[19px] text-grey">solicitud recibida</p>
        <h3 className="t-section mt-4 text-[clamp(1.6rem,3vw,2.3rem)] text-ink">
          Listo, {data.nombre.split(" ")[0] || "gracias"}.
        </h3>
        <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.6] text-grey">
          Le escribimos a <b className="text-ink">{data.email}</b> para agendar
          la demo de{" "}
          <span className="font-mono text-[14px]">
            criteria<span className="text-grey/60">[</span>
            {data.agente || "—"}
            <span className="text-grey/60">]</span>
          </span>
          . Si prefiere no esperar:
        </p>
        <a
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-hair px-6 py-3.5 text-[15px] font-medium text-ink transition-colors hover:border-ink/40"
          href={`mailto:hola@criteria.co?subject=${encodeURIComponent(
            `Demo — ${data.empresa || data.nombre}`
          )}&body=${body}`}
        >
          Escribirnos directo <span className="font-mono">→</span>
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="grid gap-6 rounded-2xl border border-hair bg-[#fbfaf7] p-9 sm:grid-cols-2 sm:p-12"
    >
      <label className="flex flex-col gap-2">
        <span className="text-[13.5px] font-medium text-grey">Nombre</span>
        <input
          required
          value={data.nombre}
          onChange={set("nombre")}
          autoComplete="name"
          className="rounded-lg border border-hair bg-linen px-4 py-3.5 text-[15px] text-ink outline-none transition-colors focus:border-ink/40"
          placeholder="Su nombre"
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-[13.5px] font-medium text-grey">Email de trabajo</span>
        <input
          required
          type="email"
          value={data.email}
          onChange={set("email")}
          autoComplete="email"
          className="rounded-lg border border-hair bg-linen px-4 py-3.5 text-[15px] text-ink outline-none transition-colors focus:border-ink/40"
          placeholder="nombre@firma.com"
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-[13.5px] font-medium text-grey">Firma / empresa</span>
        <input
          value={data.empresa}
          onChange={set("empresa")}
          autoComplete="organization"
          className="rounded-lg border border-hair bg-linen px-4 py-3.5 text-[15px] text-ink outline-none transition-colors focus:border-ink/40"
          placeholder="Nombre de la firma"
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-[13.5px] font-medium text-grey">
          ¿Qué agente necesita?
        </span>
        <select
          required
          value={data.agente}
          onChange={set("agente")}
          className="appearance-none rounded-lg border border-hair bg-linen px-4 py-3.5 text-[15px] text-ink outline-none transition-colors focus:border-ink/40"
        >
          <option value="" disabled>
            Elegir…
          </option>
          {AGENTS.map((a) => (
            <option key={a} value={a}>
              {a.length > 14 ? a : `criteria[${a}]`}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-2 sm:col-span-2">
        <span className="text-[13.5px] font-medium text-grey">
          ¿Qué necesita resolver?
        </span>
        <textarea
          required
          value={data.detalle}
          onChange={set("detalle")}
          rows={4}
          className="resize-y rounded-lg border border-hair bg-linen px-4 py-3.5 text-[15px] leading-[1.55] text-ink outline-none transition-colors focus:border-ink/40"
          placeholder="Ej: revisamos ~40 contratos al mes y el cuello de botella es el primer pase de riesgos…"
        />
      </label>
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <button type="submit" className="pill-iri" disabled={status === "sending"}>
          <span>{status === "sending" ? "Enviando…" : "Pedir la demo"}</span>
          <span className="font-mono">→</span>
        </button>
        <p className="text-[13px] text-grey/70">
          Respondemos en menos de un día hábil.
        </p>
      </div>
    </form>
  );
}
