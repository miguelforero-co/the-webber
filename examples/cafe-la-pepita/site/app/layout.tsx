import type { Metadata } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import CartDrawer from "@/components/CartDrawer";

/* Display: Archivo variable (width axis → condensed) — DEV STAND-IN for
   GT America Condensed per direction.md; swap = this one declaration. */
const display = Archivo({
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth"],
  variable: "--font-display",
});
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Café La Pepita — Café de una sola finca · San Gil, Santander",
  description:
    "Café La Pepita se cultiva a 1.800 metros en San Gil, Santander. Una sola finca, un solo café, un registro familiar.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${display.variable} ${geist.variable} ${geistMono.variable}`}>
        <SmoothScroll>
          <Nav />
          {children}
          <CartDrawer />
        </SmoothScroll>
      </body>
    </html>
  );
}
