import Screen01Hero from "@/components/sections/Screen01Hero";
import Screen02About from "@/components/sections/Screen02About";
import Screen03Journey from "@/components/sections/Screen03Journey";
import Screen03SelectedWork from "@/components/sections/Screen03SelectedWork";
import Screen05TechnicalUniverse from "@/components/sections/Screen05TechnicalUniverse";
import Screen06Research from "@/components/sections/Screen06Research";
import Screen07Experience from "@/components/sections/Screen07Experience";
import Screen08ContactFooter from "@/components/sections/Screen08ContactFooter";
import CinematicUniverseWrapper from "@/components/three/CinematicUniverseWrapper";
import ScrollChoreographer from "@/components/motion/ScrollChoreographer";
import PointerAura from "@/components/motion/PointerAura";
import ChapterRail from "@/components/layout/ChapterRail";
import CampusMinimap from "@/components/navigation/CampusMinimap";
import CampusStageShell from "@/components/layout/CampusStageShell";

export default function HomePage() {
  return (
    <div className="relative">
      <CinematicUniverseWrapper />
      <PointerAura />
      <ScrollChoreographer />
      <ChapterRail />
      <CampusMinimap />
      <CampusStageShell>
        <Screen01Hero />
        <Screen02About />
        <Screen03Journey />
        <Screen03SelectedWork />
        <Screen05TechnicalUniverse />
        <Screen06Research />
        <Screen07Experience />
        <Screen08ContactFooter />
      </CampusStageShell>
    </div>
  );
}
