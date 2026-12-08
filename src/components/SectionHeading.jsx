import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "./SplitText";
import { useMediaQuery } from "../hooks/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  align = "center",
  className = "",
}) {
  const dividerRef = useRef(null);
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (prefersReducedMotion || !dividerRef.current) return;

    const paths = dividerRef.current.querySelectorAll(".draw-line");
    const diamond = dividerRef.current.querySelector(".draw-diamond");

    const ctx = gsap.context(() => {
      paths.forEach((path) => {
        const length = path.getTotalLength ? path.getTotalLength() : 100;
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      if (diamond) {
        gsap.set(diamond, { scale: 0, opacity: 0, transformOrigin: "center" });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: dividerRef.current,
          start: "top 88%",
          once: true,
        },
      });

      tl.to(paths, {
        strokeDashoffset: 0,
        duration: 0.9,
        ease: "power3.out",
      }).to(
        diamond,
        {
          scale: 1,
          opacity: 1,
          duration: 0.45,
          ease: "back.out(1.7)",
        },
        "-=0.5"
      );
    }, dividerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const alignClasses =
    align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      {eyebrow && (
        <span className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary)]">
          {eyebrow}
        </span>
      )}

      <h2 className="max-w-3xl font-serif text-[var(--heading)]">
        <SplitText text={title} mode="words" stagger={0.05} />
        {accent && (
          <>
            {" "}
            <span className="gold-italic">
              <SplitText text={accent} mode="words" delay={0.18} stagger={0.05} />
            </span>
          </>
        )}
      </h2>

      {/* Ornamental SVG divider */}
      <div
        ref={dividerRef}
        className={`mt-6 flex items-center ${
          align === "left" ? "justify-start" : "justify-center"
        }`}
        aria-hidden="true"
      >
        <svg
          width="180"
          height="18"
          viewBox="0 0 180 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Left flourish & line */}
          <path
            className="draw-line"
            d="M4 9C10 5 14 5 18 9H82"
            stroke="#D9962B"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          {/* Center diamond */}
          <rect
            className="draw-diamond"
            x="90"
            y="4"
            width="7"
            height="7"
            transform="rotate(45 90 4)"
            fill="#D9962B"
          />
          {/* Right line & flourish */}
          <path
            className="draw-line"
            d="M176 9C170 5 166 5 162 9H98"
            stroke="#D9962B"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
