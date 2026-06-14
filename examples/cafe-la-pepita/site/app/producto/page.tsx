import type { Metadata } from "next";
import Configurator from "@/components/Configurator";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "El café — Café La Pepita",
  description:
    "Un solo café de finca. Elija la molienda y el tamaño: el empaque responde.",
};

export default function ProductoPage() {
  return (
    <main>
      <Configurator />
      <Footer />
    </main>
  );
}
