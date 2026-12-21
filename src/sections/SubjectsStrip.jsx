import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteContent } from "../data/content";
import { easings, useReducedMotion } from "../lib/motion";
import SectionHeading from "../components/SectionHeading";
import SmartImage from "../components/SmartImage";

export default function SubjectsStrip() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
      <div className="relative z-10 mx-auto max-w-[1680px]">
        <SectionHeading eyebrow="📚 School Tuition" title="Subjects We" accent="Cover" />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteContent.subjects.map((subject, idx) => (
            <motion.div
              key={subject.id}
              initial={prefersReducedMotion ? false : { opacity: 0, clipPath: "inset(16% 0 0 0)" }}
              whileInView={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: (idx % 3) * 0.06, ease: easings.premium }}
            >
              <Link
                to={`/contact?programme=School%20Tuition&subject=${encodeURIComponent(subject.name)}`}
                data-cursor="view"
                className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--card-border)] p-6 shadow-[var(--shadow-md)] transition-transform duration-500 hover:-translate-y-1.5"
              >
                <SmartImage
                  src={subject.image}
                  alt={`${subject.name} online tuition`}
                  width="600"
                  height="400"
                  fallbackEmoji={subject.emoji}
                  className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.08]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1F1812]/90 via-[#1F1812]/45 to-[#1F1812]/25 transition-opacity group-hover:opacity-95"
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-lg backdrop-blur-md">
                    {subject.emoji}
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                    {subject.grades}
                  </span>
                </div>

                <div className="relative z-10 flex items-end justify-between transition-transform duration-300 group-hover:-translate-y-1">
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    {subject.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary-light)]">
                    Explore{" "}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Language Courses: Tamil, Arabic, Hindi, French */}
        <div className="mt-12">
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary-dark)]">
            Language Courses
          </p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {siteContent.languages.map((lang) => (
              <Link
                key={lang.id}
                to={`/courses?programme=Language%20Courses`}
                className="group relative block h-44 overflow-hidden rounded-[22px] border border-[rgba(217,150,43,0.3)] bg-[#2B2118] shadow-[var(--shadow-md)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--primary)]"
              >
                <SmartImage
                  src={lang.image}
                  alt={lang.name}
                  width="480"
                  height="320"
                  className="h-full w-full transition-transform duration-700 group-hover:scale-108"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1F1812] via-[#1F1812]/55 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                  <div>
                    <p className="font-serif text-xl font-semibold text-white">
                      {lang.name}
                    </p>
                    <p className="text-xs text-[var(--primary-light)]">{lang.nativeName}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary-light)]">
                    Explore{" "}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
