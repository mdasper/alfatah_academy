import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import { siteContent } from "../data/content";
import { easings, useReducedMotion } from "../lib/motion";

const BOARD_NAMES = ["CBSE", "Tamil Nadu State Board", "ICSE", "IGCSE O Level", "IGCSE A Level"];

export default function BoardsWeTeachDark() {
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const t1 = useRef(null);
  const t2 = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !row1Ref.current || !row2Ref.current) return;
    const ctx = gsap.context(() => {
      t1.current = gsap.to(row1Ref.current, { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
      t2.current = gsap.fromTo(
        row2Ref.current,
        { xPercent: -50 },
        { xPercent: 0, duration: 30, ease: "none", repeat: -1 }
      );
    });
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      className="relative w-full overflow-hidden py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]"
      style={{ background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(#D9962B 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1680px]">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            📘 Curricula Supported
          </span>
          <h2 className="mt-2 font-serif text-[var(--on-dark)]">
            Boards We{" "}
            <span className="italic font-medium text-[var(--primary)]">Teach</span>
          </h2>
        </div>

        <div className="mt-12 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory lg:grid lg:grid-cols-5 lg:overflow-visible">
          {siteContent.boards.map((board, idx) => (
            <motion.div
              key={board.id}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: easings.premium }}
              className="min-w-[240px] snap-center lg:min-w-0"
            >
              <div className="flex h-full flex-col justify-between rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:bg-[var(--dark-card-hover)] hover:shadow-[var(--shadow-glow)]">
                <div>
                  <span className="font-serif text-3xl font-bold text-[var(--primary)]">
                    {board.short}
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-white">
                    {board.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--on-dark-muted)]">
                    {board.description}
                  </p>
                </div>

                <Link
                  to={`/contact?programme=School%20Tuition&board=${encodeURIComponent(board.id)}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary-light)] hover:underline"
                >
                  Enquire <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Two-row Infinite Board Marquee (pauses on hover) */}
        <div
          onMouseEnter={() => {
            t1.current?.pause();
            t2.current?.pause();
          }}
          onMouseLeave={() => {
            t1.current?.play();
            t2.current?.play();
          }}
          className="mt-14 space-y-3 overflow-hidden select-none opacity-40"
          aria-hidden="true"
        >
          <div ref={row1Ref} className="flex w-max gap-8">
            {[...BOARD_NAMES, ...BOARD_NAMES].map((n, i) => (
              <span key={`b1-${i}`} className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--primary-light)] whitespace-nowrap">
                {n} ·
              </span>
            ))}
          </div>
          <div ref={row2Ref} className="flex w-max gap-8">
            {[...BOARD_NAMES, ...BOARD_NAMES].map((n, i) => (
              <span key={`b2-${i}`} className="font-serif text-2xl sm:text-3xl italic text-white/70 whitespace-nowrap">
                {n} ·
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
