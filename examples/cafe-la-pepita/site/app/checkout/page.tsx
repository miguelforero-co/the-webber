import type { Metadata } from "next";
import CheckoutForm from "@/components/CheckoutForm";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Caja — Café La Pepita",
  description: "Finalice su pedido. Demostración de diseño: ningún cobro se realiza.",
};

export default function CheckoutPage() {
  return (
    <main>
      <section
        aria-label="Caja"
        style={{
          background: "var(--parchment)",
          minHeight: "100vh",
          paddingTop: "calc(var(--s-12) + var(--s-6))",
          paddingBottom: "var(--s-12)",
        }}
      >
        <CheckoutForm />
      </section>
      <Footer />
    </main>
  );
}
