import { siteContent } from "../data/content";
import PageHero from "../components/PageHero";
import OurStory from "../sections/about/OurStory";
import VisionMission from "../sections/about/VisionMission";
import JourneyTimeline from "../sections/about/JourneyTimeline";
import ValuesInActionDark from "../sections/about/ValuesInActionDark";
import FacilitiesGallery from "../sections/about/FacilitiesGallery";

export default function About() {
  const hero = siteContent.pages.about.hero;

  return (
    <main id="main-content" className="relative w-full">
      <PageHero {...hero} />
      <OurStory />
      <VisionMission />
      <JourneyTimeline />
      <ValuesInActionDark />
      <FacilitiesGallery />
    </main>
  );
}
