import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { siteContent } from "../data/content";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import SmartImage from "../components/SmartImage";

export default function SubjectsStrip() {
  return (
    <section className="relative w-full overflow-hidden bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
      <div className="relative z-10 mx-auto max-w-[1680px]">
        <SectionHeading
          eyebrow="📚 School Tuition"
          title="Subjects We"
          accent="Cover"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteContent.subjects.map((subject, idx) => (
            <Reveal key={subject.id} delay={idx * 0.05}>
              <Link
                to={`/contact?programme=School%20Tuition&subject=${encodeURIComponent(subject.name)}`}
                className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--card-border)] p-6 shadow-[var(--shadow-md)] transition-transform duration-500 hover:-translate-y-1.5"
              >
                <SmartImage
                  src={subject.image}
                  alt={`${subject.name} online tuition`}
                  width="600"
                  height="400"
                  fallbackEmoji={subject.emoji}
                  className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1F1812]/90 via-[#1F1812]/45 to-[#1F1812]/25"
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-lg backdrop-blur-md">
                    {subject.emoji}
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                    {subject.grades}
                  </span>
                </div>

                <div className="relative z-10 flex items-end justify-between">
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    {subject.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary-light)]">
                    Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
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
