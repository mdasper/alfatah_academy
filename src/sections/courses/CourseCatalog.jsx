import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calendar, CheckCircle2, Clock, Star, X } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteContent } from "../../data/content";
import { LUXURY_EASE } from "../../animations/easings";
import { useIsTouch } from "../../hooks/useIsTouch";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import Button from "../../components/Button";

function CatalogCard({ course, onViewDetails }) {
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
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 6;
    const rotateX = ((rect.height / 2 - y) / (rect.height / 2)) * 6;
    setTilt({ rotateX, rotateY });
    setSpotlight({ x, y, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: LUXURY_EASE }}
      style={{ perspective: "1000px" }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        data-cursor="hover"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: "transform 0.25s ease-out",
          boxShadow:
            "inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 14px 36px rgba(43, 33, 24, 0.08)",
        }}
        className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[rgba(217,150,43,0.18)] bg-[var(--surface)] p-5"
      >
        {!isTouch && (
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spotlight.opacity,
              background: `radial-gradient(360px circle at ${spotlight.x}px ${spotlight.y}px, rgba(217, 150, 43, 0.13), transparent 65%)`,
            }}
          />
        )}

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px]">
          <img
            src={course.image}
            alt={course.title}
            loading="lazy"
            width="640"
            height="400"
            onLoad={() => ScrollTrigger.refresh()}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
          />
          <span className="absolute top-3 right-3 rounded-full bg-gold-gradient px-3.5 py-1 text-xs font-medium text-white shadow-[var(--shadow-sm)]">
            {course.grade}
          </span>
        </div>

        <div className="relative z-10 mt-5 flex flex-1 flex-col">
          <h3 className="font-serif text-xl font-semibold text-[var(--heading)] leading-snug">
            {course.title}
          </h3>

          {/* Subject chips */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {course.subjects.map((subj) => (
              <span
                key={subj}
                className="rounded-full border border-[rgba(217,150,43,0.22)] bg-[var(--bg)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--primary-dark)]"
              >
                {subj}
              </span>
            ))}
          </div>

          {/* Tutor Row */}
          <div className="mt-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <img
                src={course.tutorAvatar}
                alt={course.tutorName}
                loading="lazy"
                width="32"
                height="32"
                className="h-8 w-8 rounded-full object-cover border border-[rgba(217,150,43,0.3)]"
              />
              <span className="text-xs font-medium text-[var(--heading)]">
                {course.tutorName}
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-[var(--heading)]">
              <Star className="h-3.5 w-3.5 fill-[var(--primary)] text-[var(--primary)]" />
              {course.rating}
            </div>
          </div>

          {/* Duration & Timing */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-soft)] px-3 py-1 text-xs font-medium text-[var(--text)]">
              <Clock className="h-3.5 w-3.5 text-[var(--primary-dark)]" />
              {course.duration}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-soft)] px-3 py-1 text-xs font-medium text-[var(--text)]">
              <Calendar className="h-3.5 w-3.5 text-[var(--primary-dark)]" />
              {course.timing}
            </span>
          </div>

          {/* Actions */}
          <div className="mt-6 flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => onViewDetails(course)}
              data-cursor="hover"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary-dark)] transition-colors hover:text-[var(--heading)]"
            >
              View Details
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <Button to={`/courses/${course.id}`} variant="primary" className="!px-5 !py-2.5 !text-xs">
              Enroll Now
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function CourseCatalog() {
  const { categories, catalog } = siteContent.pages.courses;
  const [activeCat, setActiveCat] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState(null);

  const filtered =
    activeCat === "All"
      ? catalog
      : catalog.filter((c) => c.category === activeCat);

  useEffect(() => {
    const timer = setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => clearTimeout(timer);
  }, [activeCat]);

  useEffect(() => {
    if (!selectedCourse) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCourse(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCourse]);

  return (
    <section className="relative bg-[var(--bg)] py-[72px] md:py-[140px] px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        {/* Filter Bar */}
        <div className="mx-auto max-w-4xl rounded-full border border-[rgba(217,150,43,0.22)] bg-[rgba(251,246,238,0.92)] p-2 shadow-[var(--shadow-md)]">
          <div
            role="tablist"
            aria-label="Course Categories"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
          >
            {categories.map((cat) => {
              const isActive = activeCat === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  data-cursor="hover"
                  className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-[var(--heading)] hover:text-[var(--primary-dark)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="course-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gold-gradient shadow-[var(--shadow-sm)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Count */}
        <div className="mt-8 flex items-center justify-between text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
          <span>Showing {filtered.length} courses</span>
          <span>{activeCat}</span>
        </div>

        {/* Course Grid */}
        {filtered.length > 0 ? (
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((course) => (
                <CatalogCard
                  key={course.id}
                  course={course}
                  onViewDetails={setSelectedCourse}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-16 rounded-[24px] border border-[rgba(217,150,43,0.2)] bg-[var(--surface)] p-12 text-center">
            <p className="font-serif text-2xl text-[var(--heading)]">
              No courses found in this category.
            </p>
            <div className="mt-6">
              <Button onClick={() => setActiveCat("All")} variant="secondary">
                Show All Courses
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Right-Side Slide-Over Drawer */}
      <AnimatePresence>
        {selectedCourse && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCourse.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCourse(null)}
            className="fixed inset-0 z-[90] flex justify-end bg-[#2B2118]/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-full max-w-lg overflow-y-auto bg-[var(--bg)] p-6 sm:p-10 shadow-[var(--shadow-lg)]"
            >
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close course details"
                className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(217,150,43,0.25)] bg-[var(--surface)] text-[var(--heading)] hover:bg-[var(--primary)] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded-full bg-gold-gradient px-3.5 py-1 text-xs font-medium text-white">
                {selectedCourse.grade}
              </span>

              <h3 className="mt-4 font-serif text-3xl font-semibold text-[var(--heading)]">
                {selectedCourse.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text)]">
                {selectedCourse.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 rounded-[20px] border border-[rgba(217,150,43,0.2)] bg-[var(--surface)] p-4 text-xs">
                <div>
                  <span className="text-[var(--muted)]">Duration</span>
                  <p className="mt-0.5 font-semibold text-[var(--heading)]">
                    {selectedCourse.duration}
                  </p>
                </div>
                <div>
                  <span className="text-[var(--muted)]">Schedule</span>
                  <p className="mt-0.5 font-semibold text-[var(--heading)]">
                    {selectedCourse.timing}
                  </p>
                </div>
                <div>
                  <span className="text-[var(--muted)]">Monthly Fee</span>
                  <p className="mt-0.5 font-semibold text-[var(--primary-dark)]">
                    {selectedCourse.fee}
                  </p>
                </div>
                <div>
                  <span className="text-[var(--muted)]">Lead Mentor</span>
                  <p className="mt-0.5 font-semibold text-[var(--heading)]">
                    {selectedCourse.tutorName}
                  </p>
                </div>
              </div>

              <h4 className="mt-8 font-serif text-lg font-semibold text-[var(--heading)]">
                Syllabus Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedCourse.syllabus.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--text)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Button to="/contact" variant="primary" className="w-full">
                  Book Free Demo &amp; Enquire
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
