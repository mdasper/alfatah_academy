import { siteContent } from "../../data/content";
import Card from "../../components/Card";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/SectionHeading";

export default function WhoWeTeach() {
  return (
    <section className="relative w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
      <div className="mx-auto max-w-[1680px]">
        <SectionHeading
          eyebrow="📘 Grade 4 to 12"
          title="Who We"
          accent="Teach"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteContent.gradeBands.map((band, idx) => (
            <Reveal key={band.id} delay={idx * 0.06}>
              <Card className="p-7 text-center">
                <span className="font-serif text-3xl font-bold text-[var(--primary)]">
                  {band.label}
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-white">
                  {band.title}
                </h3>
                <p className="mt-2 text-xs text-[var(--on-dark-muted)]">
                  CBSE · TN State · ICSE · IGCSE
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {siteContent.languages.map((l) => (
            <span
              key={l.id}
              className="rounded-full border border-[rgba(217,150,43,0.3)] bg-white px-4 py-1.5 text-xs font-medium text-[var(--heading)]"
            >
              {l.name} ({l.nativeName})
            </span>
          ))}
          {siteContent.specialCourses.map((c) => (
            <span
              key={c.id}
              className="rounded-full border border-[rgba(217,150,43,0.3)] bg-[var(--bg-soft)] px-4 py-1.5 text-xs font-medium text-[var(--heading)]"
            >
              {c.emoji} {c.title}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
