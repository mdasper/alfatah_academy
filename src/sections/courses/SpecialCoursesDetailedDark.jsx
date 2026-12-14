import { siteContent } from "../../data/content";
import Button from "../../components/Button";
import Reveal from "../../components/Reveal";

export default function SpecialCoursesDetailedDark() {
  return (
    <section
      className="relative w-full py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]"
      style={{ background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)" }}
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            🚀 Skill Development &amp; Foundation
          </span>
          <h2 className="mt-2 font-serif text-[var(--on-dark)]">
            Special{" "}
            <span className="italic font-medium text-[var(--primary)]">Courses</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteContent.specialCourses.map((c, idx) => (
            <Reveal key={c.id} delay={idx * 0.06}>
              <div className="flex h-full flex-col justify-between rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-7 shadow-[var(--shadow-lg)]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{c.emoji}</span>
                    <span className="rounded-full bg-[rgba(217,150,43,0.16)] px-3 py-1 text-xs font-medium text-[var(--primary-light)]">
                      {c.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-semibold text-white">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--on-dark-muted)]">{c.short}</p>

                  {/* 3-month visual marker */}
                  {c.duration === "3 months" && (
                    <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px] text-[var(--primary-light)]">
                      <span className="rounded-lg bg-white/5 py-1.5">Month 1</span>
                      <span className="rounded-lg bg-white/5 py-1.5">Month 2</span>
                      <span className="rounded-lg bg-white/5 py-1.5">Month 3</span>
                    </div>
                  )}

                  {/* Abacus Levels 1-10 visual */}
                  {c.levels && (
                    <div className="mt-4 flex items-center gap-1">
                      {Array.from({ length: 10 }, (_, i) => (
                        <span
                          key={i}
                          className="h-2 flex-1 rounded-full bg-[var(--primary)]/70"
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6">
                  <Button
                    to={`/courses/${c.id}`}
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
