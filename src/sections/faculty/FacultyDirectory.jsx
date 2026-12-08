import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteContent } from "../../data/content";
import { LUXURY_EASE } from "../../animations/easings";
import { useIsTouch } from "../../hooks/useIsTouch";
import { useLenis } from "../../hooks/useLenis";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import Button from "../../components/Button";
import SectionHeading from "../../components/SectionHeading";

function FacultyCard({ member, onSelect }) {
  const cardRef = useRef(null);
  const isTouch = useIsTouch();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e) => {
    if (isTouch || !isDesktop || prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 5;
    const rotateX = ((rect.height / 2 - y) / (rect.height / 2)) * 5;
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
        onClick={() => onSelect(member)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        data-cursor="hover"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(member);
          }
        }}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: "transform 0.25s ease-out",
          boxShadow:
            "inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 12px 32px rgba(43, 33, 24, 0.08)",
        }}
        className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)]"
      >
        {!isTouch && (
          <div
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
            style={{
              opacity: spotlight.opacity,
              background: `radial-gradient(320px circle at ${spotlight.x}px ${spotlight.y}px, rgba(217, 150, 43, 0.14), transparent 65%)`,
            }}
          />
        )}

        {/* Portrait */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[20px]">
          <img
            src={member.photo}
            alt={member.name}
            loading="lazy"
            width="400"
            height="500"
            onLoad={() => ScrollTrigger.refresh()}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />

          {/* Gold gradient overlay sliding up on hover */}
          <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-gradient-to-t from-[#2B2118]/90 via-[#2B2118]/65 to-transparent p-4 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
            <span className="rounded-full bg-gold-gradient px-3.5 py-1.5 text-xs font-medium text-white">
              View Profile
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="relative z-10 flex flex-1 flex-col p-5">
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--primary-light)]">
            {member.subject}
          </span>
          <h3 className="mt-1 font-serif text-xl font-semibold text-[var(--on-dark)]">
            {member.name}
          </h3>
          <p className="mt-1 text-xs text-[var(--on-dark-muted)]">{member.qualification}</p>
          <span className="mt-3 inline-block w-fit rounded-full border border-[var(--dark-border)] bg-white/5 px-3 py-1 text-[11px] font-medium text-[var(--on-dark)]">
            {member.experience}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function FacultyDirectory() {
  const { subjects, members } = siteContent.pages.faculty;
  const { lenis } = useLenis();
  const [activeSubject, setActiveSubject] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(null);

  const filtered = members.filter((m) => {
    const matchesSubj = activeSubject === "All" || m.subject === activeSubject;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.subject.toLowerCase().includes(q);
    return matchesSubj && matchesQuery;
  });

  useEffect(() => {
    const timer = setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => clearTimeout(timer);
  }, [activeSubject, query]);

  // Lock Lenis scroll when modal is open
  useEffect(() => {
    if (!lenis) return;
    if (selectedIdx !== null) lenis.stop();
    else lenis.start();
  }, [selectedIdx, lenis]);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowLeft")
        setSelectedIdx((i) => (i - 1 + filtered.length) % filtered.length);
      if (e.key === "ArrowRight")
        setSelectedIdx((i) => (i + 1) % filtered.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIdx, filtered.length]);

  const activeMember = selectedIdx !== null ? filtered[selectedIdx] : null;

  return (
    <section
      className="relative w-full py-16 md:py-24 px-5 sm:px-8 lg:px-12 text-[var(--on-dark)]"
      style={{
        background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)",
      }}
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            Our Team
          </span>
          <h2 className="mt-2 font-serif text-[var(--on-dark)]">
            The{" "}
            <span className="italic font-medium text-[var(--primary)]">
              Faculty
            </span>
          </h2>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-12 flex flex-col gap-3 rounded-[24px] border border-[rgba(217,150,43,0.22)] bg-[var(--dark-card)] p-3 shadow-[var(--shadow-md)] lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Faculty Subjects"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
          >
            {subjects.map((subj) => {
              const isActive = activeSubject === subj;
              return (
                <button
                  key={subj}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => {
                    setActiveSubject(subj);
                    setSelectedIdx(null);
                  }}
                  data-cursor="hover"
                  className={`relative shrink-0 rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-[var(--on-dark)] hover:text-[var(--primary-light)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="faculty-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gold-gradient"
                    />
                  )}
                  <span className="relative z-10">{subj}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-64 shrink-0">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIdx(null);
              }}
              placeholder="Search by name or subject"
              aria-label="Search faculty by name or subject"
              className="w-full rounded-full border border-[rgba(217,150,43,0.25)] bg-[var(--surface)] py-2 pl-10 pr-4 text-xs text-[var(--heading)] placeholder:text-[var(--muted)] focus:border-[var(--primary)] focus:outline-none"
            />
          </div>
        </div>

        {/* Result Count */}
        <div className="mt-6 text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
          Showing {filtered.length} educators
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((member, idx) => (
                <FacultyCard
                  key={member.id}
                  member={member}
                  onSelect={() => setSelectedIdx(idx)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-12 rounded-[24px] border border-[rgba(217,150,43,0.2)] bg-[var(--surface)] p-12 text-center">
            <p className="font-serif text-2xl text-[var(--heading)]">
              No educators match your search.
            </p>
            <div className="mt-6">
              <Button
                onClick={() => {
                  setActiveSubject("All");
                  setQuery("");
                }}
                variant="secondary"
              >
                Reset Filters
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Profile Modal */}
      <AnimatePresence>
        {activeMember && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeMember.name} Profile`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2B2118]/75 p-4 backdrop-blur-md"
          >
            <motion.div
              key={activeMember.id}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-[28px] bg-[var(--bg)] p-6 shadow-[var(--shadow-lg)] md:grid-cols-12 md:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close profile modal"
                className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(217,150,43,0.25)] bg-[var(--surface)] text-[var(--heading)] hover:bg-[var(--primary)] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Left Portrait */}
              <div className="md:col-span-5">
                <img
                  src={activeMember.photo}
                  alt={activeMember.name}
                  className="aspect-[4/5] w-full rounded-[20px] object-cover shadow-[var(--shadow-md)]"
                />
              </div>

              {/* Right Details */}
              <div className="mt-6 md:col-span-7 md:mt-0 md:pl-8 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--primary-dark)]">
                    {activeMember.subject}
                  </span>
                  <h3 className="mt-1 font-serif text-3xl font-semibold text-[var(--heading)]">
                    {activeMember.name}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {activeMember.qualification} · {activeMember.experience}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text)]">
                    {activeMember.bio}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {activeMember.subjectsHandled.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-[rgba(217,150,43,0.25)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--heading)]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-5 space-y-2">
                    {activeMember.achievements.map((ach) => (
                      <li
                        key={ach}
                        className="flex items-start gap-2 text-xs text-[var(--text)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[rgba(217,150,43,0.18)]">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIdx(
                          (i) => (i - 1 + filtered.length) % filtered.length
                        )
                      }
                      aria-label="Previous educator"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(217,150,43,0.25)] bg-[var(--surface)] text-[var(--heading)] hover:bg-[var(--primary)] hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIdx((i) => (i + 1) % filtered.length)
                      }
                      aria-label="Next educator"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(217,150,43,0.25)] bg-[var(--surface)] text-[var(--heading)] hover:bg-[var(--primary)] hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  <Button to="/contact" variant="primary" className="!px-5 !py-2.5 !text-xs">
                    Book a Demo with {activeMember.name.split(" ")[0]}
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
