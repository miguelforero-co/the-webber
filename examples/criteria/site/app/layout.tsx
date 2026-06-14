import type { Metadata } from "next";
import { Hanken_Grotesk, Spline_Sans_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

// Dev/ship stand-ins (direction.md): Hanken Grotesk → PP Neue Montreal · Spline Sans Mono → Berkeley Mono (data/notation only)
// Instrument Serif (nav/editorial accents) → stand-in for the Bureau Serif pairing observed in handhold (analyzed ref; Miguel ronda 5)
const sans = Hanken_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const mono = Spline_Sans_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Criteria — Inteligencia con criterio",
  description:
    "Servicios operados por agentes construidos con el juicio de operadores reales. Más rápido. Con criterio.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${sans.variable} ${mono.variable} ${serif.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
