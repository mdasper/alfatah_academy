import Reveal from "../../components/Reveal";

const MILESTONES = [
  { step: "Step 01", emoji: "📝", title: "Send Enquiry", desc: "Share your grade, board, and course interest." },
  { step: "Step 02", emoji: "📞", title: "We Contact You", desc: "Our team reaches out to discuss your learning needs." },
  { step: "Step 03", emoji: "🎓", title: "Choose Course & Batch", desc: "Select the right programme and schedule." },
  { step: "Step 04", emoji: "🚀", title: "Start Learning", desc: "Begin your structured online classes from home." },
];

export default function ResponsePromiseDark() {
  return (
    <section
      className="relative w-full overflow-hidden py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]"
      style={{ background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)" }}
    >
      <div className="relative z-10 mx-auto max-w-[1200px]">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            ⚡ Simple Process
          </span>
          <h2 className="mt-2 font-serif text-[var(--on-dark)]">
            What Happens{" "}
            <span className="italic font-medium text-[var(--primary)]">Next</span>
          </h2>
        </div>

        <div className="relative mt-12 space-y-6">
          {MILESTONES.map((m, idx) => (
            <div
              key={m.step}
              className={`flex flex-col md:flex-row ${
                idx % 2 === 0 ? "md:justify-start" : "md:justify-end"
              }`}
            >
              <Reveal delay={idx * 0.06} className="w-full md:w-[52%]">
                <div className="rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-6 shadow-[var(--shadow-lg)]">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-light)]">
                    <span className="text-xl">{m.emoji}</span>
                    {m.step}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-white">{m.title}</h3>
                  <p className="mt-1 text-sm text-[var(--on-dark-muted)]">{m.desc}</p>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
