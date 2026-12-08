import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteContent } from "../data/content";
import { LUXURY_EASE } from "../animations/easings";
import { useMediaQuery } from "../hooks/useMediaQuery";
import Magnetic from "../components/Magnetic";

export default function TestimonialSection() {
  const { eyebrow, title, accent, items } = siteContent.pages.home.testimonials;
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const nextSlide = () => {
    setDirection(1);
    setActive((prev) => (prev + 1) % items.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setActive((prev) => (prev - 1 + items.length) % items.length);
  };

  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [paused, active, prefersReducedMotion]);

  const current = items[active];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full overflow-hidden py-16 md:py-24 px-5 sm:px-8 lg:px-12 text-[var(--on-dark)]"
      style={{
        background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)",
      }}
    >
      {/* Drifting soft cloud/wave shapes */}
      <svg
        className="animate-drift-slow pointer-events-none absolute -top-20 -left-20 h-96 w-96 text-white/12"
        viewBox="0 0 200 200"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-0.9C87,14.6,81.4,29.2,72.4,41.6C63.4,54,51,64.2,37.1,71.8C23.2,79.4,7.8,84.4,-7.7,83.5C-23.2,82.6,-38.8,75.8,-51.9,65.7C-65,55.6,-75.6,42.2,-81.4,27C-87.2,11.8,-88.2,-5.2,-83.1,-20.2C-78,-35.2,-66.8,-48.2,-53.5,-55.8C-40.2,-63.4,-24.8,-65.6,-10.1,-69.5C4.6,-73.4,30.6,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
      </svg>
      <svg
        className="animate-drift-reverse pointer-events-none absolute -bottom-24 -right-20 h-[28rem] w-[28rem] text-white/10"
        viewBox="0 0 200 200"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M39.5,-66.4C51.9,-59.8,63.2,-50.1,71.1,-37.9C79,-25.7,83.5,-11.1,82.6,3.2C81.7,17.5,75.4,31.5,66.2,43.2C57,54.9,44.9,64.3,31.2,70.8C17.5,77.3,2.2,80.9,-12.5,79.1C-27.2,77.3,-41.3,70.1,-53.1,59.8C-64.9,49.5,-74.4,36.1,-79.1,21.1C-83.8,6.1,-83.7,-10.5,-77.6,-24.8C-71.5,-39.1,-59.4,-51.1,-45.8,-57.3C-32.2,-63.5,-17.1,-63.9,-1.7,-61.1C13.7,-58.3,27.1,-73,39.5,-66.4Z" transform="translate(100 100)" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1200px]">
        {/* Heading */}
        <div className="text-center">
          <span className="mb-3 inline-block text-xs font-medium uppercase tracking-[0.2em] text-white/85">
            {eyebrow}
          </span>
          <h2 className="font-serif text-white">
            {title} <span className="italic font-medium text-[var(--bg-deep)]">{accent}</span>
          </h2>
        </div>

        {/* Main Testimonial Card */}
        <div className="mt-12 overflow-hidden rounded-[28px] bg-[var(--surface)] p-6 shadow-[var(--shadow-lg)] sm:p-10 lg:p-12">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active}
              custom={direction}
              initial={{ opacity: 0, x: direction * 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 30 }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) nextSlide();
                else if (info.offset.x > 50) prevSlide();
              }}
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
            >
              {/* Left: Student Photo + Info */}
              <div className="lg:col-span-3 flex flex-col items-center text-center lg:items-start lg:text-left">
                <div className="h-28 w-28 overflow-hidden rounded-[20px] border border-[rgba(217,150,43,0.25)] shadow-[var(--shadow-sm)]">
                  <img
                    src={current.photo}
                    alt={current.name}
                    loading="lazy"
                    width="224"
                    height="224"
                    onLoad={() => ScrollTrigger.refresh()}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[var(--heading)]">
                  {current.name}
                </h3>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{current.grade}</p>
                <div className="mt-2.5 flex items-center gap-1">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[var(--primary)] text-[var(--primary)]"
                    />
                  ))}
                </div>
              </div>

              {/* Center: Quote in Playfair Italic */}
              <div className="lg:col-span-6 relative px-2">
                <span
                  aria-hidden="true"
                  className="font-serif text-6xl leading-none text-[var(--primary)]/35 select-none"
                >
                  &ldquo;
                </span>
                <p className="-mt-4 font-serif italic text-xl sm:text-2xl leading-relaxed text-[var(--heading)]">
                  {current.quote}
                </p>
              </div>

              {/* Right: Stack of 2 small classroom thumbnails */}
              <div className="lg:col-span-3 hidden sm:flex items-center justify-center gap-3 lg:flex-col">
                <img
                  src={current.thumbs[0]}
                  alt="Classroom session"
                  loading="lazy"
                  width="180"
                  height="120"
                  className="h-24 w-36 -rotate-3 rounded-2xl border-2 border-white object-cover shadow-[var(--shadow-md)]"
                />
                <img
                  src={current.thumbs[1]}
                  alt="Study group"
                  loading="lazy"
                  width="180"
                  height="120"
                  className="h-24 w-36 rotate-3 rounded-2xl border-2 border-white object-cover shadow-[var(--shadow-md)]"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls: Prev/Next Magnetic Arrows + Progress Dots */}
        <div className="mt-8 flex items-center justify-center gap-6">
          <Magnetic>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous testimonial"
              data-cursor="hover"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[var(--primary-dark)]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </Magnetic>

          <div className="flex items-center gap-2.5">
            {items.map((_, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setDirection(idx > active ? 1 : -1);
                    setActive(idx);
                  }}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  className={`relative h-2.5 overflow-hidden rounded-full transition-all duration-300 ${
                    isActive ? "w-10 bg-white/35" : "w-2.5 bg-white/45 hover:bg-white/75"
                  }`}
                >
                  {isActive && !paused && !prefersReducedMotion && (
                    <motion.span
                      key={`progress-${active}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 5, ease: "linear" }}
                      className="absolute inset-0 origin-left bg-white"
                    />
                  )}
                  {isActive && (paused || prefersReducedMotion) && (
                    <span className="absolute inset-0 bg-white" />
                  )}
                </button>
              );
            })}
          </div>

          <Magnetic>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next testimonial"
              data-cursor="hover"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[var(--primary-dark)]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
