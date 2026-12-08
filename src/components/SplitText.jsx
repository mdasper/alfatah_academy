import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { LUXURY_EASE } from "../animations/easings";
import { useMediaQuery } from "../hooks/useMediaQuery";

export default function SplitText({
  text = "",
  mode = "words",
  delay = 0,
  stagger = 0.05,
  className = "",
  immediate = false,
}) {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [forceVisible, setForceVisible] = useState(false);
  const ref = useRef(null);

  // Safety net: if not revealed within 1.5s of entering viewport, force visible
  useEffect(() => {
    if (immediate || prefersReducedMotion || !ref.current) return;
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
  }, [immediate, prefersReducedMotion]);

  if (prefersReducedMotion || forceVisible) {
    return (
      <span ref={ref} className={className}>
        {text}
      </span>
    );
  }

  const items =
    mode === "chars"
      ? text.split("")
      : mode === "lines"
      ? text.split("\n")
      : text.split(" ");

  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`}>
      {items.map((item, idx) => (
        <span
          key={idx}
          className="inline-block overflow-hidden align-bottom py-[0.06em] -my-[0.06em]"
        >
          <motion.span
            className="inline-block"
            initial={{ y: "105%", opacity: 0 }}
            {...(immediate
              ? { animate: { y: "0%", opacity: 1 } }
              : {
                  whileInView: { y: "0%", opacity: 1 },
                  viewport: { once: true, amount: "some" },
                })}
            transition={{
              duration: 0.7,
              delay: delay + idx * stagger,
              ease: LUXURY_EASE,
            }}
          >
            {item === " " ? "\u00A0" : item}
            {mode === "words" && idx < items.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
