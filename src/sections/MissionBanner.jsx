import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { siteContent } from "../data/content";
import { useReducedMotion } from "../lib/motion";
import Button from "../components/Button";

const GOLD_WORDS = new Set(["quality", "education", "accessible", "structured", "personalised"]);

function ScrubWord({ word, index, total, progress }) {
  const start = (index / total) * 0.7;
  const end = start + 0.25;
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  const clean = word.toLowerCase().replace(/[^a-z]/g, "");
  const isGold = GOLD_WORDS.has(clean);

  return (
    <motion.span
      style={{ opacity }}
      className={isGold ? "text-[var(--primary)]" : ""}
    >
      {word}{" "}
    </motion.span>
  );
}

export default function MissionBanner() {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const words = siteContent.brand.mission.split(" ");

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "center 45%"],
  });

  return (
    <section
      ref={ref}
      className="relative w-full bg-[var(--bg-soft)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]"
    >
      <div className="mx-auto max-w-4xl text-center">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-dark)]">
          🎓 {siteContent.brand.shortName}
        </span>

        <h2 className="mt-4 font-serif italic text-2xl sm:text-4xl leading-snug text-[var(--heading)]">
          &ldquo;
          {prefersReducedMotion
            ? siteContent.brand.mission
            : words.map((w, i) => (
                <ScrubWord
                  key={i}
                  word={w}
                  index={i}
                  total={words.length}
                  progress={scrollYProgress}
                />
              ))}
          &rdquo;
        </h2>

        <div className="mt-8">
          <Button to="/contact" variant="primary">
            Enquire Now
          </Button>
        </div>
      </div>
    </section>
  );
}
