import { siteContent } from "../data/content";
import PageHero from "../components/PageHero";
import OurStory from "../sections/about/OurStory";
import VisionMission from "../sections/about/VisionMission";
import WhoWeTeach from "../sections/about/WhoWeTeach";
import OnlineExperienceDark from "../sections/about/OnlineExperienceDark";
import FoundersAndLegal from "../sections/about/FoundersAndLegal";
import OurPromiseLight from "../sections/about/OurPromiseLight";

export default function About() {
  const hero = siteContent.pages.about.hero;

  return (
    <main id="main-content" className="relative w-full">
      <PageHero {...hero} />
      <OurStory />
      <VisionMission />
      <WhoWeTeach />
      <OnlineExperienceDark />
      <FoundersAndLegal />
      <OurPromiseLight />
    </main>
  );
}
