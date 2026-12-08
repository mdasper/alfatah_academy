import { siteContent } from "../data/content";
import PageHero from "../components/PageHero";
import FacultySpotlight from "../sections/faculty/FacultySpotlight";
import FacultyDirectory from "../sections/faculty/FacultyDirectory";
import TeachingPledge from "../sections/faculty/TeachingPledge";
import DayWithTeachersDark from "../sections/faculty/DayWithTeachersDark";
import JoinTeam from "../sections/faculty/JoinTeam";

export default function Faculty() {
  const hero = siteContent.pages.faculty.hero;

  return (
    <main id="main-content" className="relative w-full">
      <PageHero {...hero} />
      <FacultySpotlight />
      <FacultyDirectory />
      <TeachingPledge />
      <DayWithTeachersDark />
      <JoinTeam />
    </main>
  );
}
