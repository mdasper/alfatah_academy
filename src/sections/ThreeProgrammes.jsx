import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteContent } from "../data/content";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import SmartImage from "../components/SmartImage";

export default function ThreeProgrammes() {
  return (
    <section className="relative w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
      <div className="mx-auto max-w-[1680px]">
        <SectionHeading
          eyebrow="🎓 What We Offer"
          title="Three Core"
          accent="Programmes"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteContent.programmes.map((prog, idx) => (
            <Reveal key={prog.id} delay={idx * 0.08}>
              <Link
                to={`/courses?programme=${encodeURIComponent(prog.filterValue)}`}
                className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[24px] border border-[var(--card-border)] p-7 shadow-[var(--shadow-lg)]"
              >
                <SmartImage
                  src={prog.image}
                  alt={prog.title}
                  width="640"
                  height="500"
                  fallbackEmoji={prog.emoji}
                  className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1F1812]/95 via-[#1F1812]/65 to-[#1F1812]/25"
                />

                <div className="relative z-10">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/15 text-xl backdrop-blur-md">
                    {prog.emoji}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-white">
                    {prog.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--on-dark-muted)]">
                    {prog.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-white/15 pt-4">
                    {prog.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs text-white/90">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary-light)]">
                    Explore {prog.title} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
