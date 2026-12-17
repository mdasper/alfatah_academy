import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteContent } from "../data/content";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { easings, useReducedMotion } from "../lib/motion";
import SectionHeading from "../components/SectionHeading";
import SmartImage from "../components/SmartImage";

function ProgrammeCard({ prog, idx }) {
  const cardRef = useRef(null);
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [spot, setSpot] = useState({ x: 0, y: 0, o: 0 });

  const onMove = (e) => {
    if (!isFinePointer || prefersReducedMotion || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    setTilt({
      ry: ((x - r.width / 2) / (r.width / 2)) * 6,
      rx: ((r.height / 2 - y) / (r.height / 2)) * 6,
    });
    setSpot({ x, y, o: 1 });
  };

  const onLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setSpot((p) => ({ ...p, o: 0 }));
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, clipPath: "inset(12% 0 0 0)" }}
      whileInView={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.7, delay: idx * 0.08, ease: easings.premium }}
      style={{ perspective: "1000px" }}
    >
      <Link
        ref={cardRef}
        to={`/courses?programme=${encodeURIComponent(prog.filterValue)}`}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        data-cursor="view"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 0.25s ease-out",
        }}
        className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[24px] border border-[var(--card-border)] p-7 shadow-[var(--shadow-lg)]"
      >
        <SmartImage
          src={prog.image}
          alt={prog.title}
          width="640"
          height="500"
          fallbackEmoji={prog.emoji}
          className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1F1812]/95 via-[#1F1812]/65 to-[#1F1812]/25"
        />
        {isFinePointer && (
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spot.o,
              background: `radial-gradient(340px circle at ${spot.x}px ${spot.y}px, rgba(217,150,43,0.18), transparent 65%)`,
            }}
          />
        )}

        <div className="relative z-10">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/15 text-xl backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-6">
            {prog.emoji}
          </span>
          <h3 className="mt-4 font-serif text-2xl font-semibold text-white">
            {prog.title}
          </h3>
          <p className="mt-2 text-sm text-[var(--on-dark-muted)]">{prog.description}</p>

          <ul className="mt-4 space-y-1.5 border-t border-white/15 pt-4">
            {prog.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-xs text-white/90">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary-light)]">
            Explore {prog.title}{" "}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ThreeProgrammes() {
  return (
    <section className="relative w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
      <div className="mx-auto max-w-[1680px]">
        <SectionHeading eyebrow="🎓 What We Offer" title="Three Core" accent="Programmes" />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteContent.programmes.map((prog, idx) => (
            <ProgrammeCard key={prog.id} prog={prog} idx={idx} />
          ))}
        </div>
      </div>

      {/* Curved Wave Divider into Dark Boards Section */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden leading-none" aria-hidden="true">
        <svg className="relative block h-8 w-full text-[#1F1812] md:h-12" viewBox="0 0 1440 80" preserveAspectRatio="none" fill="currentColor">
          <path d="M0,48 C480,0 960,80 1440,24 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
