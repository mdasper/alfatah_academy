import { siteContent } from "../data/content";
import Card from "../components/Card";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const PILLARS = [
  {
    number: "01",
    title: "Structured Learning Programmes",
    desc: "Clear curriculum pathways across CBSE, Tamil Nadu State Board, ICSE, and IGCSE.",
  },
  {
    number: "02",
    title: "Experienced Faculty",
    desc: "Dedicated educators guiding students across school subjects, languages, and skill courses.",
  },
  {
    number: "03",
    title: "Personalised Academic Support",
    desc: "Focused online attention tailored to each student's pace and learning goals.",
  },
];

export default function WhyAlfath() {
  return (
    <section className="relative w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
      <div className="mx-auto grid max-w-[1680px] grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-[100px]">
          <SectionHeading eyebrow="✨ Our Mission" title="Why" accent="Alfath" align="left" />
          <p className="mt-5 text-base text-[var(--text)]">{siteContent.brand.mission}</p>
        </div>

        <div className="lg:col-span-7 space-y-6">
          {PILLARS.map((p, idx) => (
            <div
              key={p.number}
              className="lg:sticky"
              style={{ top: `${100 + idx * 20}px`, zIndex: idx + 1 }}
            >
              <Reveal delay={idx * 0.08}>
                <Card className="p-7 sm:p-9">
                  <span className="font-serif text-4xl font-bold text-[var(--primary)]">
                    {p.number}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--on-dark-muted)]">{p.desc}</p>
                </Card>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
