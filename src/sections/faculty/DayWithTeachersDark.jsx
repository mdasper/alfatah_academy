import Reveal from "../../components/Reveal";

const SLOTS = [
  { time: "8:00 AM", title: "Morning Prep & Lesson Planning", desc: "Faculty review weekly test scores and tailor worksheets." },
  { time: "11:00 AM", title: "Live Online Cohorts", desc: "Interactive whiteboard sessions with recorded replays." },
  { time: "4:00 PM", title: "Afternoon Campus Batches", desc: "Small-group Class 1–12 classes in sunlit rooms." },
  { time: "7:00 PM", title: "1-on-1 Doubt Clinics", desc: "Dedicated extra time for exam readiness and parent calls." },
];

export default function DayWithTeachersDark() {
  return (
    <section
      className="relative w-full overflow-hidden py-16 md:py-24 px-5 sm:px-8 lg:px-12 text-[var(--on-dark)]"
      style={{
        background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)",
      }}
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            ⏰ Daily Rhythm
          </span>
          <h2 className="mt-2 font-serif text-[var(--on-dark)]">
            A Day With Our{" "}
            <span className="italic font-medium text-[var(--primary)]">
              Teachers
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SLOTS.map((s, idx) => (
            <Reveal key={s.time} delay={idx * 0.06}>
              <div className="h-full rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-7">
                <span className="inline-block rounded-full bg-gold-gradient px-3.5 py-1 text-xs font-semibold text-white">
                  {s.time}
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[var(--on-dark)]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--on-dark-muted)]">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
