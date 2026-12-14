import { siteContent } from "../data/content";
import PageHero from "../components/PageHero";
import CourseCatalog from "../sections/courses/CourseCatalog";
import BoardSubjectMatrixDark from "../sections/courses/BoardSubjectMatrixDark";
import LanguagesSection from "../sections/courses/LanguagesSection";
import SpecialCoursesDetailedDark from "../sections/courses/SpecialCoursesDetailedDark";
import HowLearningWorks from "../sections/courses/HowLearningWorks";
import CourseFAQ from "../sections/courses/CourseFAQ";

export default function Courses() {
  const hero = siteContent.pages.courses.hero;

  return (
    <main id="main-content" className="relative w-full">
      <PageHero {...hero} />
      <CourseCatalog />
      <BoardSubjectMatrixDark />
      <LanguagesSection />
      <SpecialCoursesDetailedDark />
      <HowLearningWorks />
      <CourseFAQ />
    </main>
  );
}
