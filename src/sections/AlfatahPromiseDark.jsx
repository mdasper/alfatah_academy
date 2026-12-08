import Reveal from "../components/Reveal";

const PROMISES = [
  {
    number: "01",
    emoji: "🎯",
    title: "Quality",
    text: "20+ vetted subject specialists delivering concept-first lessons.",
  },
  {
    number: "02",
    emoji: "💛",
    title: "Care",
    text: "Small batches where every child is known, heard, and encouraged.",
  },
  {
    number: "03",
    emoji: "🏆",
    title: "Results",
    text: "Weekly tests and transparent parent reports that drive 95%+ success.",
  },
  {
    number: "04",
    emoji: "💻",
    title: "Flexibility",
    text: "Seamless campus classrooms and live interactive online cohorts.",
  },
];

export default function AlfatahPromiseDark() {
  return (
    <section
      className="relative w-full overflow-hidden py-16 md:py-24 px-5 sm:px-8 lg:px-12 text-[var(--on-dark)]"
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

      <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left: Big Student Photo + Vertical Gold Line */}
        <div className="lg:col-span-5">
          <Reveal>
            <div className="relative overflow-hidden rounded-[24px] border border-[var(--dark-border)] shadow-[var(--shadow-lg)]">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
                alt="Students thriving at Alfatah Academy"
                loading="lazy"
                width="800"
                height="960"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-[16px] border border-white/20 bg-[#1F1812]/80 p-4 backdrop-blur-md">
                <p className="font-serif italic text-base text-[var(--on-dark)]">
                  &ldquo;Confidence begins with clarity.&rdquo;
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: 4 Promise Panels */}
        <div className="lg:col-span-7">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            ✨ Our Commitment
          </span>
          <h2 className="mt-2 font-serif text-[var(--on-dark)]">
            The Alfatah{" "}
            <span className="italic font-medium text-[var(--primary)]">
              Promise
            </span>
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {PROMISES.map((p, idx) => (
              <Reveal key={p.number} delay={idx * 0.06}>
                <div className="h-full rounded-[20px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--dark-card-hover)] hover:shadow-[var(--shadow-glow)]">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-gradient text-lg">
                      {p.emoji}
                    </span>
                    <span className="font-serif text-2xl font-bold text-[var(--primary)]/40">
                      {p.number}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-[var(--on-dark)]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--on-dark-muted)]">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
