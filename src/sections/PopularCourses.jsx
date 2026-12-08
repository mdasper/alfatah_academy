import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Calendar, Star } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteContent } from "../data/content";
import { useIsTouch } from "../hooks/useIsTouch";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { LUXURY_EASE, REVEAL_EASE } from "../animations/easings";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import SmartImage from "../components/SmartImage";

function CourseCard({ course, index }) {
  const cardRef = useRef(null);
  const isTouch = useIsTouch();
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e) => {
    if (isTouch || prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 6; // max 6deg
    const rotateX = ((centerY - y) / centerY) * 6;

    setTilt({ rotateX, rotateY });
    setSpotlight({ x, y, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay: index * 0.1, ease: REVEAL_EASE }}
      style={{ perspective: "1000px" }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        data-cursor="hover"
        className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[var(--card-border)] p-5 text-[var(--on-dark)]"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: "transform 0.25s ease-out",
          background: "linear-gradient(160deg, #2B2118 0%, #3A2D22 100%)",
          boxShadow:
            "inset 0 1px 0 rgba(246, 235, 221, 0.08), 0 14px 36px rgba(20, 14, 9, 0.22)",
        }}
      >
        {/* Cursor-following gold highlight */}
        {!isTouch && (
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spotlight.opacity,
              background: `radial-gradient(380px circle at ${spotlight.x}px ${spotlight.y}px, rgba(217, 150, 43, 0.16), transparent 65%)`,
            }}
          />
        )}

        {/* Top Image with SmartImage & zoom on hover */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px]">
          <SmartImage
            src={course.image}
            alt={course.title}
            width="640"
            height="400"
            fallbackEmoji="📚"
            onLoadCallback={() => ScrollTrigger.refresh()}
            className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
          />
          <span className="absolute top-3 right-3 rounded-full bg-gold-gradient px-3.5 py-1 text-xs font-medium text-white shadow-[var(--shadow-sm)]">
            {course.grade}
          </span>
        </div>

        {/* Content */}
        <div className="relative z-10 mt-5 flex flex-1 flex-col">
          <h3 className="font-serif text-xl font-semibold text-[var(--on-dark)] leading-snug">
            {course.title}
          </h3>

          {/* Tutor Row */}
          <div className="mt-4 flex items-center gap-3">
            <SmartImage
              src={course.tutorAvatar}
              alt={course.tutorName}
              width="36"
              height="36"
              fallbackEmoji="👩‍🏫"
              className="h-9 w-9 rounded-full border border-[rgba(217,150,43,0.4)]"
            />
            <div>
              <p className="text-sm font-medium text-[var(--on-dark)]">
                {course.tutorName}
              </p>
              <p className="text-xs text-[var(--on-dark-muted)]">{course.tutorSubject}</p>
            </div>
          </div>

          {/* 5 Gold Stars + Rating */}
          <div className="mt-4 flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-[var(--primary)] text-[var(--primary)]"
              />
            ))}
            <span className="ml-1 text-xs font-semibold text-[var(--on-dark)]">
              {course.rating}
            </span>
          </div>

          {/* Chips for duration & batch timing */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(217,150,43,0.16)] px-3 py-1 text-xs font-medium text-[var(--primary-light)]">
              <Clock className="h-3.5 w-3.5" />
              {course.duration}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(217,150,43,0.16)] px-3 py-1 text-xs font-medium text-[var(--primary-light)]">
              <Calendar className="h-3.5 w-3.5" />
              {course.timing}
            </span>
          </div>

          {/* Enroll Button */}
          <div className="mt-6 pt-2">
            <Button to="/contact" variant="primary" className="w-full !py-3">
              Enroll Now
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function PopularCourses() {
  const { eyebrow, title, accent, ctaLabel, items } =
    siteContent.pages.home.popularCourses;

  return (
    <section
      className="relative py-[72px] md:py-[150px] px-4 sm:px-6 lg:px-8"
      style={{
        background: "linear-gradient(180deg, #FBF6EE 0%, #F6E9DC 100%)",
      }}
    >
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading eyebrow={eyebrow} title={title} accent={accent} />

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((course, idx) => (
            <CourseCard key={course.id} course={course} index={idx} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <Button to="/courses" variant="secondary">
            {ctaLabel}
          </Button>
        </div>
      </div>

      {/* Organic Wave Divider into WhyChooseUs (cream) */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden leading-none"
        aria-hidden="true"
      >
        <svg
          className="relative block h-12 w-full text-[var(--bg)] md:h-16"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,48 C480,0 960,80 1440,24 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
