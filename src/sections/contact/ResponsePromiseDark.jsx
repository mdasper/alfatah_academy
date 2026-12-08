import Button from "../../components/Button";
import Reveal from "../../components/Reveal";

const MILESTONES = [
  {
    step: "Step 01",
    emoji: "📝",
    title: "Send Enquiry",
    desc: "Fill out the quick form or message us on WhatsApp.",
    chip: "2 minutes",
  },
  {
    step: "Step 02",
    emoji: "📞",
    title: "We Call You Within 24 Hours",
    desc: "Our academic counselor understands your child's grade and goals.",
    chip: "Within 24h",
  },
  {
    step: "Step 03",
    emoji: "🎓",
    title: "Attend a Free Demo Class",
    desc: "Experience our small-batch teaching on campus or live online.",
    chip: "Free",
  },
  {
    step: "Step 04",
    emoji: "🚀",
    title: "Join and Start Learning",
    desc: "Get placed in the right batch with weekly progress tracking.",
    chip: "Same week",
  },
];

export default function ResponsePromiseDark() {
  return (
    <section
      className="relative w-full overflow-hidden py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]"
      style={{
        background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(#D9962B 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            ⚡ Fast &amp; Personal
          </span>
          <h2 className="mt-2 font-serif text-[var(--on-dark)]">
            Our Response{" "}
            <span className="italic font-medium text-[var(--primary)]">
              Promise
            </span>
          </h2>
        </div>

        {/* Winding Zig-Zag Road */}
        <div className="relative mt-14 space-y-8">
          {MILESTONES.map((m, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div
                key={m.step}
                className={`flex flex-col md:flex-row ${
                  isLeft ? "md:justify-start" : "md:justify-end"
                }`}
              >
                <Reveal delay={idx * 0.08} className="w-full md:w-[54%]">
                  <div className="relative rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-6 sm:p-8 shadow-[var(--shadow-lg)]">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-light)]">
                        <span className="text-xl">{m.emoji}</span>
                        {m.step}
                      </span>
                      <span className="rounded-full bg-[rgba(217,150,43,0.18)] px-3 py-1 text-[11px] font-medium text-[var(--primary-light)]">
                        {m.chip}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--on-dark-muted)]">
                      {m.desc}
                    </p>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>

        {/* Full-width Gold CTA Strip */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-[24px] bg-gold-gradient p-7 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-white">
              Ready? Send your enquiry now
            </h3>
            <p className="text-sm text-white/90">
              Our counselors respond within 24 hours.
            </p>
          </div>
          <Button
            variant="white"
            onClick={() => window.scrollTo({ top: 360, behavior: "smooth" })}
          >
            Go to Form
          </Button>
        </div>
      </div>
    </section>
  );
}
