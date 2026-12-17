import { useRef, useState } from "react";
import { siteContent } from "../data/content";
import Button from "../components/Button";

export default function SpecialCoursesCarouselDark() {
  const scrollRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const courses = siteContent.specialCourses;

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll <= 0) return;
    const idx = Math.round((scrollLeft / maxScroll) * (courses.length - 1));
    setActiveIdx(idx);
  };

  return (
    <section
      className="relative w-full overflow-hidden py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]"
      style={{ background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)" }}
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            🚀 Skill Development
          </span>
          <h2 className="mt-2 font-serif text-[var(--on-dark)]">
            Special{" "}
            <span className="italic font-medium text-[var(--primary)]">Courses</span>
          </h2>
        </div>

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          data-cursor="drag"
          className="mt-12 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory lg:grid lg:grid-cols-3 lg:overflow-visible"
        >
          {courses.map((course, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={course.id}
                className={`min-w-[285px] snap-center transition-all duration-300 lg:min-w-0 lg:scale-100 lg:opacity-100 ${
                  isActive ? "scale-100 opacity-100" : "scale-[0.94] opacity-80"
                }`}
              >
                <div className="flex h-full flex-col justify-between rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-7 shadow-[var(--shadow-lg)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-gradient text-xl">
                        {course.emoji}
                      </span>
                      <span className="rounded-full bg-[rgba(217,150,43,0.16)] px-3 py-1 text-xs font-medium text-[var(--primary-light)]">
                        {course.duration}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-white">
                      {course.title}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--on-dark-muted)]">
                      {course.short}
                    </p>
                  </div>

                  <div className="mt-6">
                    <Button
                      to={`/courses/${course.id}`}
                      variant="primary"
                      className="w-full !py-2.5 !text-xs"
                    >
                      Enquire Now
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Carousel Progress Bar */}
        <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/10 lg:hidden">
          <div
            className="h-full bg-gold-gradient transition-all duration-300"
            style={{ width: `${((activeIdx + 1) / courses.length) * 100}%` }}
          />
        </div>
      </div>
    </section>
  );
}
