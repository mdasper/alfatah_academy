import Reveal from "../../components/Reveal";

const VALUES_BENTO = [
  {
    title: "Discipline",
    emoji: "🧭",
    text: "Consistent study routines, punctual feedback, and structured exam preparation.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Excellence",
    emoji: "🏆",
    text: "High academic standards paired with clear, step-by-step conceptual mastery.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Care",
    emoji: "💛",
    text: "A safe, encouraging environment where every student's pace is respected.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Integrity",
    emoji: "🛡️",
    text: "Honest progress reporting to parents and genuine mentorship without shortcuts.",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=700&q=80",
  },
];

export default function ValuesInActionDark() {
  return (
    <section
      className="relative w-full overflow-hidden py-16 md:py-24 px-5 sm:px-8 lg:px-12 text-[var(--on-dark)]"
      style={{
        background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)",
      }}
    >
      <div className="relative z-10 mx-auto max-w-[1280px]">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            ✨ Core Principles
          </span>
          <h2 className="mt-2 font-serif text-[var(--on-dark)]">
            Values in{" "}
            <span className="italic font-medium text-[var(--primary)]">
              Action
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {VALUES_BENTO.map((val, idx) => (
            <Reveal key={val.title} delay={idx * 0.06}>
              <div className="group relative flex min-h-[240px] flex-col justify-end overflow-hidden rounded-[24px] border border-[var(--dark-border)] p-7 shadow-[var(--shadow-lg)]">
                <img
                  src={val.image}
                  alt={val.title}
                  loading="lazy"
                  width="700"
                  height="450"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1F1812]/95 via-[#1F1812]/60 to-[#1F1812]/25"
                />
                <div className="relative z-10">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/15 text-lg backdrop-blur-md">
                    {val.emoji}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                    {val.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--on-dark-muted)]">
                    {val.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
