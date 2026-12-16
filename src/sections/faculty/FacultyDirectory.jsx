import { useState } from "react";
import { siteContent } from "../../data/content";
import Reveal from "../../components/Reveal";

export default function FacultyDirectory() {
  const [activeDept, setActiveDept] = useState("All");

  const filtered =
    activeDept === "All"
      ? siteContent.facultyMembers
      : siteContent.facultyMembers.filter((m) => m.department === activeDept);

  return (
    <section
      className="relative w-full py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]"
      style={{ background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)" }}
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            👩‍🏫 Subject Departments
          </span>
          <h2 className="mt-2 font-serif text-[var(--on-dark)]">
            Department{" "}
            <span className="italic font-medium text-[var(--primary)]">Explorer</span>
          </h2>
        </div>

        {/* Department Chips */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {siteContent.facultyDepartments.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setActiveDept(dept)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                activeDept === dept
                  ? "bg-gold-gradient text-white"
                  : "border border-[var(--dark-border)] bg-[var(--dark-card)] text-[var(--on-dark)] hover:border-[var(--primary)]"
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Faculty Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((m, idx) => (
            <Reveal key={m.id} delay={idx * 0.04}>
              <div className="flex h-full flex-col justify-between rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-6 shadow-[var(--shadow-lg)]">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold-gradient font-serif text-lg font-bold text-white">
                    {m.initials}
                  </div>
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--primary-light)]">
                      {m.department}
                    </span>
                    <h3 className="font-serif text-lg font-semibold text-white">
                      Experienced Faculties
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm text-[var(--on-dark-muted)]">{m.subject}</p>

                {m.isSample && (
                  <span className="mt-4 inline-block w-fit rounded-full bg-white/10 px-3 py-1 text-[11px] text-[var(--on-dark-muted)]">
                    Faculty profiles coming soon
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
