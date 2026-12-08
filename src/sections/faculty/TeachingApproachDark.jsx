import { ClipboardCheck, HeartHandshake, Lightbulb, PenTool } from "lucide-react";
import { siteContent } from "../../data/content";
import Reveal from "../../components/Reveal";

const APPROACH_ICONS = {
  Lightbulb,
  PenTool,
  ClipboardCheck,
  HeartHandshake,
};

export default function TeachingApproachDark() {
  const { eyebrow, title, accent, items } = siteContent.pages.faculty.approach;

  return (
    <section className="relative overflow-hidden bg-[#2B2118] py-[72px] md:py-[150px] px-4 sm:px-6 lg:px-8 text-[var(--bg)]">
      {/* Faint gold dotted pattern & blurred glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(#D9962B 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(217,150,43,0.18)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px]">
        <div className="text-center max-w-2xl mx-auto">
          <span className="mb-3 inline-block text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            {eyebrow}
          </span>
          <h2 className="font-serif text-[var(--bg)]">
            {title}{" "}
            <span className="italic font-medium text-[var(--primary)]">
              {accent}
            </span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => {
            const Icon = APPROACH_ICONS[item.icon];
            return (
              <Reveal key={item.number} delay={idx * 0.08}>
                <div className="group h-full rounded-[24px] border border-white/15 bg-white/5 p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-[var(--primary)] hover:shadow-[var(--shadow-glow)]">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient text-white">
                      {Icon && <Icon className="h-5 w-5" />}
                    </div>
                    <span className="font-serif text-3xl font-bold text-[var(--primary)]/35">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-serif text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--bg-deep)]/85">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
