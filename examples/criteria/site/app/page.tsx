import SiteNav from "./components/SiteNav";
import Hero from "./components/Hero";
import Thesis from "./components/Thesis";
import EngineRoomField from "./components/EngineRoomField";
import AgentCatalogue from "./components/AgentCatalogue";
import HowWeBuild from "./components/HowWeBuild";
import Proof from "./components/Proof";
import TwoModels from "./components/TwoModels";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      {/* nav lives at page level: a fixed nav inside a section's stacking
          context paints UNDER later siblings (Miguel ronda 4, item 2) */}
      <SiteNav />
      <Hero />
      <Thesis />
      <EngineRoomField />
      <AgentCatalogue />
      <HowWeBuild />
      <Proof />
      <TwoModels />
      <FinalCTA />
      <Footer />
    </main>
  );
}
