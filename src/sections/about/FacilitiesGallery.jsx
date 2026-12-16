import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LUXURY_EASE } from "../../animations/easings";
import { useLenis } from "../../hooks/useLenis";
import SectionHeading from "../../components/SectionHeading";
import SmartImage from "../../components/SmartImage";

const CATEGORIES = ["All", "Classrooms", "Labs", "Library", "Activities"];

const GALLERY_ITEMS = [
  { src: "/images/hero-classroom.webp", caption: "Collaborative Study Tables", category: "Classrooms", emoji: "🏫", aspect: "aspect-[4/5]" },
  { src: "/images/math-board.webp", caption: "Interactive Math Sessions", category: "Classrooms", emoji: "🧮", aspect: "aspect-[4/3]" },
  { src: "/images/science-lab.webp", caption: "Science & Lab Demonstrations", category: "Labs", emoji: "🔬", aspect: "aspect-[1/1]" },
  { src: "/images/english-books.webp", caption: "Quiet Reading & Library Corner", category: "Library", emoji: "📚", aspect: "aspect-[4/5]" },
  { src: "/images/group-study.webp", caption: "Small-Group Mentorship", category: "Activities", emoji: "🤝", aspect: "aspect-[4/3]" },
  { src: "/images/sunlit-class.webp", caption: "Bright Sunlit Classrooms", category: "Classrooms", emoji: "☀️", aspect: "aspect-[1/1]" },
  { src: "/images/online-laptop.webp", caption: "Live Online Studio & Computer Lab", category: "Labs", emoji: "💻", aspect: "aspect-[4/3]" },
  { src: "/images/campus-hall.webp", caption: "Weekly Assessment Hall", category: "Activities", emoji: "🏆", aspect: "aspect-[4/5]" },
  { src: "/images/teacher-students.webp", caption: "Smart Board Teaching", category: "Classrooms", emoji: "👩‍🏫", aspect: "aspect-[4/3]" },
  { src: "/images/student-desk.webp", caption: "Focused Study Desks", category: "Library", emoji: "✏️", aspect: "aspect-[1/1]" },
  { src: "/images/hero-classroom.webp", caption: "Prize-Giving & Celebrations", category: "Activities", emoji: "🎉", aspect: "aspect-[4/3]" },
  { src: "/images/science-lab.webp", caption: "Practical Experiment Zone", category: "Labs", emoji: "⚗️", aspect: "aspect-[4/5]" },
];

export default function FacilitiesGallery() {
  const { lenis } = useLenis();
  const [activeCat, setActiveCat] = useState("All");
  const [selectedIdx, setSelectedIdx] = useState(null);

  const filtered =
    activeCat === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCat);

  const close = () => setSelectedIdx(null);
  const prev = () =>
    setSelectedIdx((i) => (i - 1 + filtered.length) % filtered.length);
  const next = () => setSelectedIdx((i) => (i + 1) % filtered.length);

  useEffect(() => {
    if (!lenis) return;
    if (selectedIdx !== null) lenis.stop();
    else lenis.start();
  }, [selectedIdx, lenis]);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIdx, filtered.length]);

  return (
    <section className="relative w-full bg-[var(--bg)] py-16 md:py-24">
      <div className="mx-auto max-w-[1680px] px-[clamp(16px,4vw,64px)]">
        <SectionHeading
          eyebrow="🏛️ Campus Life"
          title="Facilities"
          accent="Gallery"
        />

        {/* Category Filter Chips */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = activeCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCat(cat);
                  setSelectedIdx(null);
                }}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? "text-white"
                    : "border border-[rgba(217,150,43,0.28)] bg-white text-[var(--heading)] hover:border-[var(--primary)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gold-gradient"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-bleed Masonry Grid (edge-to-edge) */}
      <div className="mt-10 w-full px-3 sm:px-4">
        <div className="columns-1 gap-3.5 space-y-3.5 sm:columns-2 lg:columns-4">
          {filtered.map((img, idx) => (
            <button
              key={`${img.caption}-${idx}`}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-[20px] border border-[rgba(217,150,43,0.3)] text-left shadow-[var(--shadow-sm)]"
            >
              <SmartImage
                src={img.src}
                alt={img.caption}
                width="600"
                height="700"
                fallbackEmoji={img.emoji}
                onLoadCallback={() => ScrollTrigger.refresh()}
                className={`${img.aspect} w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1F1812]/90 via-[#1F1812]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                <div>
                  <span className="mb-1 inline-block text-base">{img.emoji}</span>
                  <p className="font-serif text-sm font-semibold text-white">
                    {img.caption}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                  View <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIdx !== null && filtered[selectedIdx] && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Facility Image Lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1F1812]/90 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white hover:text-[var(--heading)]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white hover:text-[var(--heading)]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={selectedIdx}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) next();
                else if (info.offset.x > 50) prev();
              }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[82vh] max-w-4xl overflow-hidden rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-2 shadow-[var(--shadow-lg)]"
            >
              <img
                src={filtered[selectedIdx].src}
                alt={filtered[selectedIdx].caption}
                className="max-h-[70vh] w-full rounded-[18px] object-contain"
              />
              <div className="flex items-center justify-between px-4 py-3 text-sm text-[var(--on-dark)]">
                <span className="font-serif font-medium">
                  {filtered[selectedIdx].emoji} {filtered[selectedIdx].caption}
                </span>
                <span className="text-xs text-[var(--on-dark-muted)] tabular-nums">
                  {selectedIdx + 1} / {filtered.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next image"
              className="absolute right-4 sm:right-8 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white hover:text-[var(--heading)]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
