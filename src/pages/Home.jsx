import HeroSection from "../sections/HeroSection";
import SubjectsStrip from "../sections/SubjectsStrip";
import AlfatahPromiseDark from "../sections/AlfatahPromiseDark";
import PopularCourses from "../sections/PopularCourses";
import WhyChooseUs from "../sections/WhyChooseUs";
import StatsStrip from "../sections/StatsStrip";
import TestimonialSection from "../sections/TestimonialSection";
import MomentsMarquee from "../sections/MomentsMarquee";

export default function Home() {
  return (
    <main id="main-content" className="relative w-full">
      <HeroSection />
      <SubjectsStrip />
      <AlfatahPromiseDark />
      <PopularCourses />
      <WhyChooseUs />
      <StatsStrip />
      <TestimonialSection />
      <MomentsMarquee />
    </main>
  );
}
