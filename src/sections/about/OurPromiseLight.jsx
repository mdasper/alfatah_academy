import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { siteContent } from "../../data/content";
import { useReducedMotion } from "../../lib/motion";
import Button from "../../components/Button";

function ScrubWord({ word, index, total, progress }) {
  const start = (index / total) * 0.7;
  const end = start + 0.25;
  const opacity = useTransform(progress, [start, end], [0.25, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

export default function OurPromiseLight() {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const words = siteContent.brand.signOff.split(" ");
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "center 50%"],
  });

  return (
    <section ref={ref} className="relative w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-center">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-serif italic text-2xl sm:text-4xl text-[var(--heading)]">
          {prefersReducedMotion
            ? siteContent.brand.signOff
            : words.map((w, i) => (
                <ScrubWord key={i} word={w} index={i} total={words.length} progress={scrollYProgress} />
              ))}
        </h2>
        <div className="mt-8">
          <Button to="/courses" variant="primary">
            Explore Courses
          </Button>
        </div>
      </div>
    </section>
  );
}
