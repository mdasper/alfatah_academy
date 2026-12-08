import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { siteContent } from "../data/content";
import { useLenis } from "../hooks/useLenis";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { LUXURY_EASE, REVEAL_EASE } from "../animations/easings";
import Button from "../components/Button";
import Magnetic from "../components/Magnetic";
import SplitText from "../components/SplitText";

const HERO_SLIDES = [
  {
    id: 1,
    badge: "Class 1–12  |  Online & Offline Tuition",
    headlineBefore: "Empower Your",
    headlineAccent: "Learning",
    headlineAfter: "Journey",
    subtitle:
      "Personalised coaching for students from Class 1 to 12, led by 20+ experienced educators and backed by proven results.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
    alt: "Smiling teacher guiding students around a study table",
    objectPos: "center center",
  },
  {
    id: 2,
    badge: "20+ Vetted Subject Specialists",
    headlineBefore: "20+ Expert",
    headlineAccent: "Educators",
    headlineAfter: "Who Care",
    subtitle:
      "Dedicated mentors who simplify complex concepts, track weekly progress, and inspire genuine curiosity.",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80",
    alt: "Experienced educator teaching in a warm classroom",
    objectPos: "center 30%",
  },
  {
    id: 3,
    badge: "3+ Live Interactive Online Cohorts",
    headlineBefore: "Learn Anywhere with",
    headlineAccent: "Online",
    headlineAfter: "Courses",
    subtitle:
      "Live classes, recorded replays, and 1-on-1 doubt-clearing clinics delivered to your home.",
    image:
      "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1600&q=80",
    alt: "Student learning online with a laptop",
    objectPos: "center center",
  },
  {
    id: 4,
    badge: "Primary · Middle · Matric · FSc · O/A-Levels",
    headlineBefore: "Class 1 to 12, One",
    headlineAccent: "Trusted",
    headlineAfter: "Academy",
    subtitle:
      "A safe, warm, and aspirational environment where every student builds lasting academic confidence.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80",
    alt: "Group of happy students studying together",
    objectPos: "center center",
  },
];

export default function HeroSection() {
  const { introComplete } = useLenis();
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const hero = siteContent.pages.home.hero;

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

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const slide = HERO_SLIDES[active];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Alfatah Academy Highlights"
      className="relative flex min-h-[100dvh] min-h-[640px] w-full items-center overflow-hidden bg-[#2B2118] pt-28 pb-24"
    >
      {/* Full-bleed Background Slides */}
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
            style={{ objectPosition: slide.objectPos }}
            className="h-full w-full object-cover"
          />
          {/* Warm-brown gradient overlay for AA contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(43,33,24,0.85) 0%, rgba(43,33,24,0.52) 55%, rgba(43,33,24,0.28) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#2B2118]/80 to-transparent"
          />
        </motion.div>
      </AnimatePresence>

      {/* Main Content Container */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        onDragEnd={(_, info) => {
          if (info.offset.x < -50) nextSlide();
          else if (info.offset.x > 50) prevSlide();
        }}
        className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12"
      >
        {/* Left/Center Content */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 18 }}
              animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.55, ease: REVEAL_EASE }}
            >
              {/* Pill Badge */}
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-white backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--primary-light)] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--primary)]" />
                </span>
                <span>{slide.badge}</span>
              </div>

              {/* H1 */}
              <h1 className="font-serif text-[2.25rem] sm:text-5xl lg:text-[4.25rem] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
                {introComplete && (
                  <>
                    <SplitText
                      text={slide.headlineBefore}
                      mode="words"
                      immediate
                      delay={0.05}
                      stagger={0.05}
                    />{" "}
                    <span className="italic font-medium text-[var(--primary-light)]">
                      <SplitText
                        text={slide.headlineAccent}
                        mode="words"
                        immediate
                        delay={0.22}
                        stagger={0.05}
                      />
                    </span>{" "}
                    <SplitText
                      text={slide.headlineAfter}
                      mode="words"
                      immediate
                      delay={0.32}
                      stagger={0.05}
                    />
                  </>
                )}
              </h1>

              <p className="mx-auto mt-5 max-w-[540px] text-base sm:text-lg text-[var(--bg-deep)]/95 lg:mx-0">
                {slide.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Button to="/contact" variant="primary">
              {hero.primaryCta}
            </Button>
            <Button
              to="/courses"
              variant="secondary"
              className="!border-white/60 !text-white hover:!bg-white hover:!text-[var(--heading)]"
            >
              {hero.secondaryCta}
            </Button>
          </div>

          {/* Trust Row */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-5 lg:justify-start">
            <div className="flex items-center -space-x-3">
              {hero.avatars.map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt={`Alfatah Academy student ${idx + 1}`}
                  width="38"
                  height="38"
                  className="h-9 w-9 rounded-full border-2 border-[#2B2118] object-cover"
                />
              ))}
              <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#2B2118] bg-gold-gradient text-xs font-semibold text-white">
                +
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs sm:text-sm font-medium text-white/90">
              <span>{hero.trustItems[0]}</span>
              <span className="h-4 w-[1px] bg-white/30" aria-hidden="true" />
              <span>{hero.trustItems[1]}</span>
            </div>
          </div>
        </div>

        {/* Right side left open so the hero photography breathes cleanly */}
        <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />
      </motion.div>

      {/* Bottom Slider Controls & Scroll Indicator */}
      <div className="absolute inset-x-0 bottom-8 z-20 mx-auto flex max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Numbered Progress Indicators */}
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
                  className={`text-xs font-medium tabular-nums transition-colors ${
                    isActive ? "text-[var(--primary-light)]" : "text-white/50 group-hover:text-white/80"
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="relative h-[2px] w-10 sm:w-14 overflow-hidden rounded-full bg-white/25">
                  {isActive && !paused && !prefersReducedMotion && (
                    <motion.span
                      key={`hero-prog-${active}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 6, ease: "linear" }}
                      className="absolute inset-0 origin-left bg-gold-gradient"
                    />
                  )}
                  {isActive && (paused || prefersReducedMotion) && (
                    <span className="absolute inset-0 bg-gold-gradient" />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Prev / Next Magnetic Glass Arrows */}
        <div className="flex items-center gap-2.5">
          <Magnetic>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[var(--heading)]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[var(--heading)]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Organic Wave Divider */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 overflow-hidden leading-none"
        aria-hidden="true"
      >
        <svg
          className="relative block h-8 w-full text-[var(--bg)] md:h-12"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,40 C360,80 1080,0 1440,48 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
