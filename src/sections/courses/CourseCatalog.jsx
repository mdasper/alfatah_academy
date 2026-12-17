import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, Search, X } from "lucide-react";
import { getAllCatalogCourses, siteContent } from "../../data/content";
import { LUXURY_EASE } from "../../animations/easings";
import Button from "../../components/Button";
import SmartImage from "../../components/SmartImage";

const TABS = ["All", "School Tuition", "Language Courses", "Special Courses"];

export default function CourseCatalog() {
  const [searchParams] = useSearchParams();
  const initialProg = searchParams.get("programme");
  const [activeTab, setActiveTab] = useState(
    TABS.includes(initialProg) ? initialProg : "All"
  );
  const [activeBoard, setActiveBoard] = useState("All boards");
  const [query, setQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);

  const allCourses = getAllCatalogCourses();

  const filtered = allCourses.filter((c) => {
    const matchTab = activeTab === "All" || c.category === activeTab;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.short.toLowerCase().includes(q);
    return matchTab && matchQuery;
  });

  useEffect(() => {
    if (!selectedCourse) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCourse(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCourse]);

  return (
    <section className="relative w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
      <div className="mx-auto max-w-[1680px]">
        {/* Filter & Search Bar */}
        <div className="flex flex-col gap-3 rounded-[24px] border border-[rgba(217,150,43,0.22)] bg-white/90 p-3 shadow-[var(--shadow-md)] lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label="Programme Categories" className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:justify-start">
            {TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-[var(--heading)] hover:text-[var(--primary-dark)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="course-explorer-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gold-gradient"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search subjects, languages, courses..."
              aria-label="Search courses"
              className="w-full rounded-full border border-[rgba(217,150,43,0.28)] bg-[var(--bg)] py-2 pl-10 pr-4 text-xs text-[var(--heading)] placeholder:text-[var(--muted)] focus:border-[var(--primary)] focus:outline-none"
            />
          </div>
        </div>

        {/* Secondary Board Chip Row for School Tuition */}
        {activeTab === "School Tuition" && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {["All boards", ...siteContent.boards.map((b) => b.name)].map((bName) => (
              <button
                key={bName}
                type="button"
                onClick={() => setActiveBoard(bName)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeBoard === bName
                    ? "bg-[#2B2118] text-[var(--primary-light)]"
                    : "border border-[rgba(217,150,43,0.25)] bg-white text-[var(--heading)]"
                }`}
              >
                {bName}
              </button>
            ))}
          </div>
        )}

        <div className="mt-6 text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
          Showing {filtered.length} programmes
        </div>

        {/* Dark Course Cards Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((course) => (
              <motion.div
                key={course.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[var(--card-border)] p-5 text-[var(--on-dark)] shadow-[var(--shadow-lg)]"
                style={{ background: "linear-gradient(160deg, #2B2118 0%, #3A2D22 100%)" }}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px]">
                  <SmartImage
                    src={course.image}
                    alt={course.title}
                    width="640"
                    height="400"
                    fallbackEmoji={course.emoji}
                    className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#1F1812]/80 px-3 py-1 text-[11px] font-medium text-[var(--primary-light)] backdrop-blur-md">
                    {course.category}
                  </span>
                </div>

                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-white">
                      {course.title}
                    </h3>
                    <p className="mt-2 text-xs text-[var(--on-dark-muted)]">
                      {course.short}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[rgba(217,150,43,0.16)] px-3 py-1 text-[11px] font-medium text-[var(--primary-light)]">
                        <Clock className="h-3 w-3" />
                        {course.duration}
                      </span>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90">
                        {course.fee}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCourse(course)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary-light)] hover:underline"
                    >
                      Details <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <Button
                      to={`/contact?${course.queryParams}`}
                      variant="primary"
                      className="!px-5 !py-2 !text-xs"
                    >
                      Enquire Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Details Drawer */}
      <AnimatePresence>
        {selectedCourse && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCourse(null)}
            className="fixed inset-0 z-[90] flex items-end justify-center bg-[#1F1812]/70 backdrop-blur-sm sm:items-stretch sm:justify-end"
          >
            <motion.div
              initial={{ y: "100%", x: 0 }}
              animate={{ y: "0%", x: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 80) setSelectedCourse(null);
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88dvh] w-full overflow-y-auto rounded-t-[28px] bg-[var(--bg)] p-6 shadow-[var(--shadow-lg)] sm:h-full sm:max-h-none sm:max-w-md sm:rounded-none sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close details"
                className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(217,150,43,0.25)] bg-white text-[var(--heading)]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mt-4 aspect-[16/9] w-full overflow-hidden rounded-[18px]">
                <SmartImage
                  src={selectedCourse.image}
                  alt={selectedCourse.title}
                  width="640"
                  height="360"
                  fallbackEmoji={selectedCourse.emoji}
                  className="h-full w-full"
                />
              </div>

              <span className="mt-5 inline-block rounded-full bg-gold-gradient px-3.5 py-1 text-xs font-medium text-white">
                {selectedCourse.category}
              </span>
              <h3 className="mt-3 font-serif text-3xl font-semibold text-[var(--heading)]">
                {selectedCourse.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text)]">
                {selectedCourse.short}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 rounded-[20px] border border-[rgba(217,150,43,0.25)] bg-white p-5 text-xs text-[var(--heading)]">
                <div>
                  <span className="text-[var(--muted)]">Level / Grade</span>
                  <p className="mt-0.5 font-semibold">{selectedCourse.grade}</p>
                </div>
                <div>
                  <span className="text-[var(--muted)]">Boards / Track</span>
                  <p className="mt-0.5 font-semibold">{selectedCourse.boardLabel}</p>
                </div>
                <div>
                  <span className="text-[var(--muted)]">Duration</span>
                  <p className="mt-0.5 font-semibold">{selectedCourse.duration}</p>
                </div>
                <div>
                  <span className="text-[var(--muted)]">Mode &amp; Fees</span>
                  <p className="mt-0.5 font-semibold">Online · {selectedCourse.fee}</p>
                </div>
              </div>

              <h4 className="mt-6 font-serif text-lg font-semibold text-[var(--heading)]">
                Programme Highlights
              </h4>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[var(--text)]">
                {selectedCourse.category === "School Tuition" && (
                  <>
                    <li>• Aligned with CBSE, Tamil Nadu State Board, ICSE &amp; IGCSE</li>
                    <li>• Structured online lessons with experienced faculty</li>
                    <li>• Personalised academic support for Grade 4 to 12</li>
                  </>
                )}
                {selectedCourse.category === "Language Courses" && (
                  <>
                    <li>• Structured reading, writing &amp; comprehension</li>
                    <li>• Guided online practice at your own pace</li>
                    <li>• Suitable for school students &amp; beginners</li>
                  </>
                )}
                {selectedCourse.category === "Special Courses" && (
                  <>
                    <li>• Focused skill-development &amp; conceptual mastery</li>
                    <li>• Step-by-step progression ({selectedCourse.duration})</li>
                    <li>• Personalised online guidance from experienced faculty</li>
                  </>
                )}
              </ul>

              <div className="mt-8">
                <Button to={`/contact?${selectedCourse.queryParams}`} variant="primary" className="w-full">
                  Enquire Now
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
