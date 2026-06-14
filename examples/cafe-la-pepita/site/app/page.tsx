import Hero from "@/components/sections/Hero";
import TerroirMarquee from "@/components/sections/TerroirMarquee";
import ChapterTerritorio from "@/components/sections/ChapterTerritorio";
import ChapterRegistro from "@/components/sections/ChapterRegistro";
import ChapterProceso from "@/components/sections/ChapterProceso";
import ThesisVoid from "@/components/sections/ThesisVoid";
import ProductSection from "@/components/sections/ProductSection";
import ManosBand from "@/components/sections/ManosBand";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <TerroirMarquee />
      <ChapterTerritorio />
      <ChapterRegistro />
      <ChapterProceso />
      <ThesisVoid />
      <ProductSection />
      <ManosBand />
      <Footer />
    </main>
  );
}
