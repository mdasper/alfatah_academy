import { siteContent } from "../data/content";
import Button from "../components/Button";
import Reveal from "../components/Reveal";

export default function SpecialCoursesCarouselDark() {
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

        <div className="mt-12 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory lg:grid lg:grid-cols-3 lg:overflow-visible">
          {siteContent.specialCourses.map((course, idx) => (
            <Reveal
              key={course.id}
              delay={idx * 0.06}
              className="min-w-[280px] snap-center lg:min-w-0"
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
