import { useRef } from "react";
import gsap from "gsap";
import { useIsTouch } from "../hooks/useIsTouch";
import { useMediaQuery } from "../hooks/useMediaQuery";

export default function Magnetic({
  children,
  strength = 0.32,
  radius = 80,
  className = "",
}) {
  const ref = useRef(null);
  const isTouch = useIsTouch();
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const handleMouseMove = (e) => {
    if (isTouch || prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    const distance = Math.hypot(deltaX, deltaY);

    if (distance < radius + Math.max(rect.width, rect.height) / 2) {
      gsap.to(ref.current, {
        x: deltaX * strength,
        y: deltaY * strength,
        duration: 0.4,
        ease: "power3.out",
      });
    }
  };

  const handleMouseLeave = () => {
    if (isTouch || prefersReducedMotion || !ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.65,
      ease: "elastic.out(1, 0.45)",
    });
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
