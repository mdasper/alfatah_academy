import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { siteContent } from "../data/content";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const SUBJECT_MEDIA = {
  Mathematics: {
    emoji: "🧮",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80",
    span: "md:row-span-2 min-h-[260px]",
  },
  Science: {
    emoji: "🔬",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80",
    span: "min-h-[200px]",
  },
  English: {
    emoji: "📖",
    image:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80",
    span: "min-h-[200px]",
  },
  Tamil: {
    emoji: "✏️",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80",
    span: "min-h-[200px]",
  },
  "Social Science": {
    emoji: "🌍",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80",
    span: "min-h-[200px]",
  },
  Computer: {
    emoji: "💻",
    image:
      "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=600&q=80",
    span: "md:col-span-2 min-h-[200px]",
  },
};

export default function SubjectsStrip() {
  const { eyebrow, title, accent, items } = siteContent.pages.home.subjects;

  return (
    <section className="relative w-full overflow-hidden bg-[var(--bg)] py-16 md:py-24 px-5 sm:px-8 lg:px-12">
      {/* Faint outlined background word */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 font-serif text-[14vw] font-bold leading-none text-transparent select-none opacity-[0.06]"
        style={{ WebkitTextStroke: "1.5px #B87A1A" }}
      >
        LEARN
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px]">
        <SectionHeading eyebrow={eyebrow} title={title} accent={accent} />

        {/* 6-Card Photo-Backed Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {items.map((subject, idx) => {
            const media = SUBJECT_MEDIA[subject.name] || SUBJECT_MEDIA.Science;
            return (
              <Reveal key={subject.name} delay={idx * 0.06} className={media.span}>
                <Link
                  to="/courses"
                  className="group relative flex h-full min-h-[210px] w-full flex-col justify-between overflow-hidden rounded-[24px] border border-[rgba(217,150,43,0.25)] p-6 shadow-[var(--shadow-md)] transition-transform duration-500 hover:-translate-y-1.5"
                >
                  <img
                    src={media.image}
                    alt={`${subject.name} at Alfatah Academy`}
                    loading="lazy"
                    width="600"
                    height="450"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1F1812]/90 via-[#1F1812]/45 to-[#1F1812]/25 transition-opacity group-hover:opacity-95"
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-lg backdrop-blur-md">
                      {media.emoji}
                    </span>
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                      {subject.grade}
                    </span>
                  </div>

                  <div className="relative z-10 flex items-end justify-between">
                    <h3 className="font-serif text-2xl font-semibold text-white">
                      {subject.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary-light)] opacity-80 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                      Explore <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
