import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLenis } from "../hooks/useLenis";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { LUXURY_EASE, REVEAL_EASE } from "../animations/easings";
import Button from "../components/Button";
import Magnetic from "../components/Magnetic";
import SplitText from "../components/SplitText";

const HERO_SLIDES = [
  {
    id: 1,
    badge: "Online | Grade 4 to 12",
    headlineBefore: "Quality Online",
    headlineAccent: "Education,",
    headlineAfter: "Grade 4 to 12",
    subtitle:
      "We are pleased to offer a wide range of online learning programmes for students from Grade 4 to Grade 12, along with specialised language and skill-development courses.",
    image: "/images/online-laptop.webp",
    alt: "Student learning online on a laptop",
  },
  {
    id: 2,
    badge: "Online | 4 Major Boards",
    headlineBefore: "CBSE, State Board,",
    headlineAccent: "ICSE",
    headlineAfter: "and IGCSE",
    subtitle:
      "Structured online tuition aligned with CBSE, Tamil Nadu State Board, ICSE, and IGCSE (O Level & A Level).",
    image: "/images/teacher-students.webp",
    alt: "Educator guiding students in a structured lesson",
  },
  {
    id: 3,
    badge: "Online | 4 Language Programmes",
    headlineBefore: "Languages that",
    headlineAccent: "open",
    headlineAfter: "doors",
    subtitle:
      "Specialised online language courses in Tamil, Arabic, Hindi, and French.",
    image: "/images/english-books.webp",
    alt: "Language books and study notebooks",
    showLanguages: true,
  },
  {
    id: 4,
    badge: "Online | Special Courses & Skills",
    headlineBefore: "NEET, JEE,",
    headlineAccent: "Abacus",
    headlineAfter: "and more",
    subtitle:
      "Focused skill-development programmes including Abacus (Levels 1–10), Vedic Mathematics, Spoken English, and NEET & JEE Foundation.",
    image: "/images/science-lab.webp",
    alt: "Science and mathematics learning",
  },
];

const TRUST_CHIPS = ["4 Boards", "4 Languages", "Grade 4 to 12", "20+ Educators"];

export default function HeroSection() {
  const { introComplete } = useLenis();
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextSlide = () => setActive((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () =>
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [paused, active, prefersReducedMotion]);

  const slide = HERO_SLIDES[active];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Alfath Online Tutoring Academy Highlights"
      className="relative flex min-h-[100dvh] min-h-[640px] w-full items-center overflow-hidden bg-[#1F1812] pt-28 pb-24"
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="absolute inset-0"
        >
          <motion.img
            src={slide.image}
            alt={slide.alt}
            width="1600"
            height="1066"
            initial={prefersReducedMotion ? false : { scale: 1.08 }}
            animate={prefersReducedMotion ? undefined : { scale: 1 }}
            transition={{ duration: 6.5, ease: "easeOut" }}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(31,24,18,0.88) 0%, rgba(31,24,18,0.58) 55%, rgba(31,24,18,0.3) 100%)",
            }}
          />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-[clamp(16px,4vw,64px)]">
        <div className="max-w-3xl text-center lg:text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 18 }}
              animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.55, ease: REVEAL_EASE }}
            >
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-white backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />
                <span>{slide.badge}</span>
              </div>

              <h1 className="font-serif text-[2.25rem] sm:text-5xl lg:text-[4.25rem] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
                {introComplete && (
                  <>
                    <SplitText text={slide.headlineBefore} mode="words" immediate delay={0.05} />{" "}
                    <span className="italic font-medium text-[var(--primary-light)]">
                      <SplitText text={slide.headlineAccent} mode="words" immediate delay={0.2} />
                    </span>{" "}
                    <SplitText text={slide.headlineAfter} mode="words" immediate delay={0.3} />
                  </>
                )}
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-[var(--on-dark-muted)] lg:mx-0">
                {slide.subtitle}
              </p>

              {slide.showLanguages && (
                <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
                  <span className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs text-white backdrop-blur-md" lang="ta">
                    தமிழ் · Tamil
                  </span>
                  <span className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs text-white backdrop-blur-md" dir="rtl" lang="ar">
                    العربية
                  </span>
                  <span className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs text-white backdrop-blur-md" lang="hi">
                    हिन्दी · Hindi
                  </span>
                  <span className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs text-white backdrop-blur-md" lang="fr">
                    Français · French
                  </span>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Button to="/contact" variant="primary">
              Enquire Now
            </Button>
            <Button
              to="/courses"
              variant="secondary"
              className="!border-white/60 !text-white hover:!bg-white hover:!text-[var(--heading)]"
            >
              Explore Courses
            </Button>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            {TRUST_CHIPS.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-white/90 backdrop-blur-sm"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Slider Controls */}
      <div className="absolute inset-x-0 bottom-8 z-20 mx-auto flex max-w-[1680px] items-center justify-between px-[clamp(16px,4vw,64px)]">
        <div className="flex items-center gap-3">
          {HERO_SLIDES.map((s, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className="group flex flex-col items-start gap-1.5"
              >
                <span
                  className={`text-xs font-medium tabular-nums ${
                    isActive ? "text-[var(--primary-light)]" : "text-white/50"
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="relative h-[2px] w-10 sm:w-14 overflow-hidden rounded-full bg-white/25">
                  {isActive && <span className="absolute inset-0 bg-gold-gradient" />}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <Magnetic>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-[var(--heading)]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-[var(--heading)]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
