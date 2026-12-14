import HeroSection from "../sections/HeroSection";
import ThreeProgrammes from "../sections/ThreeProgrammes";
import BoardsWeTeachDark from "../sections/BoardsWeTeachDark";
import SubjectsStrip from "../sections/SubjectsStrip";
import SpecialCoursesCarouselDark from "../sections/SpecialCoursesCarouselDark";
import WhyAlfath from "../sections/WhyAlfath";
import AtAGlanceDark from "../sections/AtAGlanceDark";
import MissionBanner from "../sections/MissionBanner";

export default function Home() {
  return (
    <main id="main-content" className="relative w-full">
      <HeroSection />
      <ThreeProgrammes />
      <BoardsWeTeachDark />
      <SubjectsStrip />
      <SpecialCoursesCarouselDark />
      <WhyAlfath />
      <AtAGlanceDark />
      <MissionBanner />
    </main>
  );
}
