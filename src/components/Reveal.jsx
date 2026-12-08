import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { REVEAL_EASE } from "../animations/easings";
import { useMediaQuery } from "../hooks/useMediaQuery";

export default function Reveal({
  children,
  delay = 0,
  duration = 0.7,
  y = 32,
  className = "",
}) {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [forceVisible, setForceVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion || !ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          const timer = setTimeout(() => setForceVisible(true), 1500);
          return () => clearTimeout(timer);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || forceVisible) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration,
        delay,
        ease: REVEAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
