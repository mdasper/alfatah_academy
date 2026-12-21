import { CheckCircle2 } from "lucide-react";
import Reveal from "../../components/Reveal";
import SmartImage from "../../components/SmartImage";

const POINTS = [
  "Learn comfortably from home with structured online programmes",
  "Personalised academic support tailored to each student's pace",
  "Aligned with CBSE, Tamil Nadu State Board, ICSE, and IGCSE",
];

export default function OnlineExperienceDark() {
  return (
    <section
      className="relative w-full py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]"
      style={{ background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)" }}
    >
      <div className="mx-auto grid max-w-[1680px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal>
            <div className="overflow-hidden rounded-[24px] border border-[var(--dark-border)] shadow-[var(--shadow-lg)]">
              <SmartImage
                src="/images/spoken-english.webp"
                alt="Online learning from home"
                width="800"
                height="520"
                className="aspect-[16/10] w-full"
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            💻 100% Online Academy
          </span>
          <h2 className="mt-2 font-serif text-[var(--on-dark)]">
            The Online{" "}
            <span className="italic font-medium text-[var(--primary)]">
              Learning
            </span>{" "}
            Experience
          </h2>
          <ul className="mt-6 space-y-4">
            {POINTS.map((pt) => (
              <li key={pt} className="flex items-start gap-3 text-base text-[var(--on-dark)]">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[var(--primary)]" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
