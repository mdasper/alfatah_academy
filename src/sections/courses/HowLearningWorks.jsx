import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2 } from "lucide-react";
import { LUXURY_EASE } from "../../animations/easings";
import SectionHeading from "../../components/SectionHeading";
import SmartImage from "../../components/SmartImage";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    number: "01",
    title: "Enroll",
    emoji: "📝",
    desc: "Pick your course and book a free demo class.",
    image: "/images/group-study.webp",
    gets: ["Free demo class", "Diagnostic level check", "Flexible batch choice"],
  },
  {
    number: "02",
    title: "Learn",
    emoji: "📚",
    desc: "Expert teachers explain every concept in small batches.",
    image: "/images/teacher-students.webp",
    gets: ["Live interactive classes", "Structured study notes", "1-on-1 doubt clearing"],
  },
  {
    number: "03",
    title: "Practice",
    emoji: "✏️",
    desc: "Daily practice, weekly tests and instant feedback.",
    image: "/images/math-board.webp",
    gets: ["Guided worksheets", "Weekly mock tests", "Detailed progress reports"],
  },
  {
    number: "04",
    title: "Excel",
    emoji: "🏆",
    desc: "Track growth, boost confidence, score higher.",
    image: "/images/campus-hall.webp",
    gets: ["Monthly parent updates", "Exam revision plan", "Top board results"],
  },
];

export default function HowLearningWorks() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  const current = STEPS[active];

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 35%",
        end: "bottom 65%",
        onUpdate: (self) => {
          const idx = Math.min(STEPS.length - 1, Math.floor(self.progress * STEPS.length));
          setActive(idx);
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]"
    >
      <div className="mx-auto max-w-[1680px]">
        <SectionHeading
          eyebrow="✨ Simple 4-Step Journey"
          title="How Learning"
          accent="Works"
        />
        <p className="mt-4 text-center text-base text-[var(--text)]">
          From first call to top marks, in 4 simple steps.
        </p>

        {/* Desktop Split Stepper */}
        <div className="mt-14 hidden lg:grid lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left: Vertical Stepper */}
          <div className="lg:col-span-6 space-y-4">
            {STEPS.map((step, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={step.number}
                  type="button"
                  aria-current={isActive ? "step" : undefined}
                  onClick={() => setActive(idx)}
                  className={`w-full rounded-[24px] border p-6 text-left transition-all duration-300 ${
                    isActive
                      ? "border-[var(--primary)] bg-[#2B2118] text-[var(--on-dark)] shadow-[var(--shadow-glow)]"
                      : "border-[rgba(217,150,43,0.22)] bg-white/70 text-[var(--heading)] opacity-70 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center gap-5">
                    <span
                      className={`font-serif text-4xl font-bold ${
                        isActive ? "text-[var(--primary)]" : "text-[var(--primary)]/50"
                      }`}
                    >
                      {step.number}
                    </span>
                    <div>
                      <h3
                        className={`font-serif text-2xl font-semibold ${
                          isActive ? "text-white" : "text-[var(--heading)]"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={`mt-1 text-sm ${
                          isActive ? "text-[var(--on-dark-muted)]" : "text-[var(--text)]"
                        }`}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Photo Panel + "What you get" Dark Glass Card */}
          <div className="lg:col-span-6 lg:sticky lg:top-[100px]">
            <div className="relative overflow-hidden rounded-[28px] border border-[rgba(217,150,43,0.3)] shadow-[var(--shadow-lg)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.number}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: LUXURY_EASE }}
                  className="aspect-[4/3] w-full"
                >
                  <SmartImage
                    src={current.image}
                    alt={current.title}
                    width="800"
                    height="600"
                    fallbackEmoji={current.emoji}
                    className="h-full w-full"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Floating Dark Glass Card */}
              <div className="absolute bottom-5 left-5 right-5 rounded-[20px] border border-[var(--dark-border)] bg-[#1F1812]/90 p-5 text-[var(--on-dark)] backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-light)]">
                    What you get
                  </span>
                  <span className="text-xl">{current.emoji}</span>
                </div>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {current.gets.map((g) => (
                    <li key={g} className="flex items-center gap-1.5 text-xs text-white">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="mt-10 space-y-6 lg:hidden">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="overflow-hidden rounded-[24px] border border-[var(--card-border)] bg-[#2B2118] text-[var(--on-dark)] shadow-[var(--shadow-md)]"
            >
              <SmartImage
                src={step.image}
                alt={step.title}
                width="600"
                height="360"
                fallbackEmoji={step.emoji}
                className="aspect-[16/9] w-full"
              />
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl font-bold text-[var(--primary)]">
                    {step.number}
                  </span>
                  <span className="text-2xl">{step.emoji}</span>
                </div>
                <h3 className="mt-2 font-serif text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--on-dark-muted)]">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
