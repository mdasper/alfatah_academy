import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useReducedMotion } from "../lib/motion";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const prefersReducedMotion = useReducedMotion();

  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState("");
  const [hiddenOnInput, setHiddenOnInput] = useState(false);

  const disabled = !isFinePointer || prefersReducedMotion;

  useEffect(() => {
    if (disabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xRing = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (e) => {
      if (!visible) setVisible(true);
      gsap.set(dot, { x: e.clientX, y: e.clientY });
      xRing(e.clientX);
      yRing(e.clientY);
    };

    const onOver = (e) => {
      const target = e.target;
      if (target.closest("input, textarea, select")) {
        setHiddenOnInput(true);
        return;
      }
      setHiddenOnInput(false);

      if (target.closest('[data-cursor="drag"]')) {
        setLabel("Drag");
        gsap.to(ring, { width: 64, height: 64, duration: 0.25, ease: "power3.out" });
      } else if (target.closest('[data-cursor="view"]')) {
        setLabel("View");
        gsap.to(ring, { width: 64, height: 64, duration: 0.25, ease: "power3.out" });
      } else if (target.closest('a, button, [role="button"]')) {
        setLabel("");
        gsap.to(ring, {
          width: 52,
          height: 52,
          backgroundColor: "rgba(217, 150, 43, 0.14)",
          duration: 0.25,
          ease: "power3.out",
        });
      }
    };

    const onOut = (e) => {
      const target = e.target;
      if (target.closest("input, textarea, select")) {
        setHiddenOnInput(false);
      }
      if (target.closest('a, button, [role="button"], [data-cursor="view"], [data-cursor="drag"]')) {
        setLabel("");
        gsap.to(ring, {
          width: 34,
          height: 34,
          backgroundColor: "transparent",
          duration: 0.25,
          ease: "power3.out",
        });
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [disabled, visible]);

  if (disabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[10000] transition-opacity duration-200 ${
        visible && !hiddenOnInput ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--primary)]"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 flex h-[34px] w-[34px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(217,150,43,0.6)] text-[10px] font-semibold uppercase tracking-wider text-[var(--primary-light)]"
      >
        {label}
      </div>
    </div>
  );
}
