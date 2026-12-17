import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteContent } from "../../data/content";
import { easings } from "../../lib/motion";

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

        {/* Sliding Tab Indicator */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {siteContent.facultyDepartments.map((dept) => {
            const isActive = activeDept === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setActiveDept(dept)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? "text-white"
                    : "border border-[var(--dark-border)] bg-[var(--dark-card)] text-[var(--on-dark)] hover:border-[var(--primary)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="faculty-dept-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gold-gradient"
                  />
                )}
                <span className="relative z-10">{dept}</span>
              </button>
            );
          })}
        </div>

        {/* Faculty Cards with AnimatePresence popLayout & rotating gold ring */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((m) => (
              <motion.div
                key={m.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: easings.premium }}
                className="group flex h-full flex-col justify-between rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-6 shadow-[var(--shadow-lg)] transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="flex items-center gap-4">
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold-gradient font-serif text-lg font-bold text-white">
                    <span
                      aria-hidden="true"
                      className="absolute -inset-1 rounded-full border border-dashed border-[var(--primary)]/60 animate-[spin_14s_linear_infinite]"
                    />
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
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
