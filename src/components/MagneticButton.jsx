import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useReducedMotion } from "../lib/motion";

export default function MagneticButton({
  children,
  strength = 0.3,
  radius = 80,
  className = "",
}) {
  const ref = useRef(null);
  const xToRef = useRef(null);
  const yToRef = useRef(null);
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const prefersReducedMotion = useReducedMotion();

  const disabled = !isFinePointer || prefersReducedMotion;

  useEffect(() => {
    if (disabled || !ref.current) return;
    xToRef.current = gsap.quickTo(ref.current, "x", { duration: 0.45, ease: "power3.out" });
    yToRef.current = gsap.quickTo(ref.current, "y", { duration: 0.45, ease: "power3.out" });
  }, [disabled]);

  const handleMouseMove = (e) => {
    if (disabled || !ref.current || !xToRef.current || !yToRef.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);

    if (dist < radius + Math.max(rect.width, rect.height) / 2) {
      xToRef.current(dx * strength);
      yToRef.current(dy * strength);
    }
  };

  const handleMouseLeave = () => {
    if (disabled || !xToRef.current || !yToRef.current) return;
    xToRef.current(0);
    yToRef.current(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
}
