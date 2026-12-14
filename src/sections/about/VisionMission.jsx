import { BookOpen, HeartHandshake, Users } from "lucide-react";
import Reveal from "../../components/Reveal";

const PILLARS = [
  {
    number: "01",
    title: "Structured Learning Programmes",
    icon: BookOpen,
    text: "Well-organised online tuition across Grade 4 to Grade 12, aligned with CBSE, Tamil Nadu State Board, ICSE, and IGCSE.",
  },
  {
    number: "02",
    title: "Experienced Faculty",
    icon: Users,
    text: "Dedicated educators across Mathematics, Sciences, Social Science, Commerce, Languages, and Skill Development.",
  },
  {
    number: "03",
    title: "Personalised Academic Support",
    icon: HeartHandshake,
    text: "Individual attention so every student builds clarity, confidence, and steady academic progress.",
  },
];

export default function VisionMission() {
  return (
    <section
      className="relative w-full py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]"
      style={{ background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)" }}
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            🎓 How We Teach
          </span>
          <h2 className="mt-2 font-serif text-[var(--on-dark)]">
            Our Three{" "}
            <span className="italic font-medium text-[var(--primary)]">Pillars</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((p, idx) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.number} delay={idx * 0.08}>
                <div className="h-full rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-8 shadow-[var(--shadow-lg)]">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-serif text-4xl font-bold text-[var(--primary)]/25">
                      {p.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[var(--on-dark-muted)]">{p.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
