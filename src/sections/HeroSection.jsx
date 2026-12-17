import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { useLenis } from "../hooks/useLenis";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { easings, useReducedMotion } from "../lib/motion";
import Button from "../components/Button";
import MagneticButton from "../components/MagneticButton";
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

const DUST_PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${(i * 17 + 5) % 94}%`,
  top: `${(i * 23 + 8) % 88}%`,
  size: (i % 3) + 2,
  duration: 6 + (i % 5) * 1.4,
  delay: (i % 4) * 0.6,
}));

const FLOATING_CHIPS = [
  { label: "Grade 4–12", delay: 0, offset: "mr-0" },
  { label: "CBSE · ICSE · IGCSE", delay: 0.8, offset: "mr-10" },
  { label: "20+ Educators", delay: 1.5, offset: "mr-4" },
];

export default function HeroSection() {
  const { introComplete } = useLenis();
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);

  const sectionRef = useRef(null);
  const headingParallaxRef = useRef(null);
  const chipsParallaxRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const scrubY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const scrubOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const nextSlide = () => setActive((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () =>
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  // Autoplay 6s (paused on hover, reduced motion, off-screen, or hidden tab)
  useEffect(() => {
    if (paused || prefersReducedMotion || !inView || document.hidden) return;
    const timer = setInterval(nextSlide, 6000);
    const onVis = () => {
      if (document.hidden) clearInterval(timer);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [paused, active, prefersReducedMotion, inView]);

  // Pause particles when off-screen
  useEffect(() => {
    if (!sectionRef.current) return;
    const obs = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.1 }
    );
    obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  // Hide scroll cue after first scroll
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 30) setHasScrolled(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mouse parallax (desktop fine pointer only)
  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion || !sectionRef.current) return;
    const xHead = gsap.quickTo(headingParallaxRef.current, "x", { duration: 0.6, ease: "power3.out" });
    const yHead = gsap.quickTo(headingParallaxRef.current, "y", { duration: 0.6, ease: "power3.out" });
    const xChip = gsap.quickTo(chipsParallaxRef.current, "x", { duration: 0.7, ease: "power3.out" });
    const yChip = gsap.quickTo(chipsParallaxRef.current, "y", { duration: 0.7, ease: "power3.out" });

    const onMove = (e) => {
      const rx = e.clientX / window.innerWidth - 0.5;
      const ry = e.clientY / window.innerHeight - 0.5;
      xHead(rx * 14);
      yHead(ry * 10);
      xChip(rx * -22);
      yChip(ry * -16);
    };

    const node = sectionRef.current;
    node.addEventListener("mousemove", onMove, { passive: true });
    return () => node.removeEventListener("mousemove", onMove);
  }, [isFinePointer, prefersReducedMotion]);

  const slide = HERO_SLIDES[active];

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Alfath Online Tutoring Private Limited Highlights"
      className="relative flex min-h-[100dvh] min-h-[640px] w-full items-center overflow-hidden bg-[#1F1812] pt-28 pb-24"
    >
      {/* Background Slides: Crossfade + Clip-Path Wipe + Ken Burns 1.0 -> 1.08 (7s) */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, clipPath: "inset(0 0 0 100%)" }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, clipPath: "inset(0 0 0 0%)" }
          }
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: easings.smooth }}
          className="absolute inset-0"
        >
          <motion.img
            src={slide.image}
            alt={slide.alt}
            width="1600"
            height="1066"
            fetchPriority={active === 0 ? "high" : "auto"}
            initial={prefersReducedMotion ? false : { scale: 1 }}
            animate={prefersReducedMotion ? undefined : { scale: 1.08 }}
            transition={{ duration: 7, ease: "linear" }}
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
          {/* Subtle gold vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 75% 30%, rgba(217,150,43,0.14) 0%, transparent 55%)",
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Floating Gold Dust Particles (paused when off-screen) */}
      {!prefersReducedMotion && inView && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {DUST_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              className="absolute rounded-full bg-[var(--primary-light)]"
              style={{ left: p.left, top: p.top, width: p.size, height: p.size, opacity: 0.35 }}
              animate={{ y: [-14, 14, -14], opacity: [0.15, 0.45, 0.15] }}
              transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </div>
      )}

      {/* Main Content with Scroll Scrub & Touch Swipe */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: scrubY, opacity: scrubOpacity }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        onDragEnd={(_, info) => {
          if (info.offset.x < -50) nextSlide();
          else if (info.offset.x > 50) prevSlide();
        }}
        className="relative z-10 mx-auto grid w-full max-w-[1680px] grid-cols-1 items-center gap-10 px-[clamp(16px,4vw,64px)] lg:grid-cols-12"
      >
        {/* Left Column */}
        <div ref={headingParallaxRef} className="lg:col-span-8 text-center lg:text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 16 }}
              animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.5, ease: easings.premium }}
            >
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-white backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />
                <span>{slide.badge}</span>
              </div>

              <h1 className="font-serif text-[2.25rem] sm:text-5xl lg:text-[4.25rem] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
                {introComplete && (
                  <>
                    <SplitText text={slide.headlineBefore} mode="words" immediate delay={0.04} stagger={0.06} />{" "}
                    <span className="italic font-medium text-[var(--primary-light)]">
                      <SplitText text={slide.headlineAccent} mode="words" immediate delay={0.18} stagger={0.06} />
                    </span>{" "}
                    <SplitText text={slide.headlineAfter} mode="words" immediate delay={0.28} stagger={0.06} />
                  </>
                )}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35, ease: easings.premium }}
                className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-[var(--on-dark-muted)] lg:mx-0"
              >
                {slide.subtitle}
              </motion.p>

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

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={introComplete ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.5, delay: 0.45, ease: easings.premium }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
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
          </motion.div>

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

        {/* Right Decorative Floating Chips (Desktop only) */}
        <div ref={chipsParallaxRef} className="hidden lg:flex lg:col-span-4 flex-col items-end gap-4">
          {FLOATING_CHIPS.map((c) => (
            <motion.div
              key={c.label}
              animate={prefersReducedMotion ? undefined : { y: [-6, 6, -6] }}
              transition={{ duration: 4.5, delay: c.delay, repeat: Infinity, ease: "easeInOut" }}
              className={`${c.offset} rounded-full border border-white/25 bg-white/12 px-5 py-2.5 text-xs font-semibold tracking-wide text-white shadow-[var(--shadow-md)] backdrop-blur-md`}
            >
              {c.label}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Controls: Numbered Progress Bars (01 / 04) + Scroll Cue + Arrows */}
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
                  {isActive && !paused && !prefersReducedMotion && (
                    <motion.span
                      key={`hero-bar-${active}`}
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
          <span className="ml-1 text-[11px] text-white/50 tabular-nums">/ 04</span>
        </div>

        {/* Scroll Cue (fades out after first scroll) */}
        <motion.div
          animate={{ opacity: hasScrolled ? 0 : 0.85 }}
          transition={{ duration: 0.35 }}
          className="hidden md:flex flex-col items-center gap-1.5 pointer-events-none"
          aria-hidden="true"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/70">Scroll</span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-5 w-[1.5px] rounded-full bg-gold-gradient"
          />
        </motion.div>

        <div className="flex items-center gap-2.5">
          <MagneticButton>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-[var(--heading)]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </MagneticButton>
          <MagneticButton>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-[var(--heading)]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </MagneticButton>
        </div>
      </div>

      {/* Curved Top Edge Overlap into Next Section */}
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
