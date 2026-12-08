import { siteContent } from "../data/content";
import PageHero from "../components/PageHero";
import CourseCatalog from "../sections/courses/CourseCatalog";
import OnlineCoursesDark from "../sections/courses/OnlineCoursesDark";
import HowLearningWorks from "../sections/courses/HowLearningWorks";
import LearningGuaranteeDark from "../sections/courses/LearningGuaranteeDark";
import CourseFAQ from "../sections/courses/CourseFAQ";

export default function Courses() {
  const hero = siteContent.pages.courses.hero;

  return (
    <main id="main-content" className="relative w-full">
      <PageHero {...hero} />
      <CourseCatalog />
      <OnlineCoursesDark />
      <HowLearningWorks />
      <LearningGuaranteeDark />
      <CourseFAQ />
    </main>
  );
}
