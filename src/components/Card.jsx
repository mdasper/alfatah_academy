import { useRef, useState } from "react";
import { useIsTouch } from "../hooks/useIsTouch";

export default function Card({ children, className = "", ...props }) {
  const cardRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 });
  const isTouch = useIsTouch();

  const handleMouseMove = (e) => {
    if (isTouch || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    if (isTouch) return;
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-[24px] border border-[var(--card-border)] text-[var(--on-dark)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[var(--shadow-glow)] ${className}`}
      style={{
        background: "linear-gradient(160deg, #2B2118 0%, #3A2D22 100%)",
        boxShadow:
          "inset 0 1px 0 rgba(246, 235, 221, 0.08), 0 12px 32px rgba(20, 14, 9, 0.22), 0 2px 6px rgba(20, 14, 9, 0.14)",
      }}
      {...props}
    >
      {/* Subtle gold dotted pattern inside card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(#D9962B 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Cursor-following soft gold spotlight */}
      {!isTouch && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.opacity,
            background: `radial-gradient(360px circle at ${spotlight.x}px ${spotlight.y}px, rgba(217, 150, 43, 0.16), transparent 65%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
