import { useEffect, useRef } from "react";
import gsap from "gsap";
import { siteContent } from "../data/content";
import { useLenis } from "../hooks/useLenis";
import { useMediaQuery } from "../hooks/useMediaQuery";

export default function MarqueeBand() {
  const trackRef = useRef(null);
  const tweenRef = useRef(null);
  const { lenis } = useLenis();
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const items = siteContent.pages.home.marquee;

  useEffect(() => {
    if (prefersReducedMotion || !trackRef.current) return;

    const ctx = gsap.context(() => {
      tweenRef.current = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
      });
    }, trackRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Respond to Lenis scroll velocity & direction
  useEffect(() => {
    if (!lenis || prefersReducedMotion) return;

    const onScroll = ({ velocity }) => {
      if (!tweenRef.current) return;
      const speed = Math.min(Math.max(Math.abs(velocity) * 0.12, 1), 3.5);
      const dir = velocity < 0 ? -1 : 1;
      gsap.to(tweenRef.current, {
        timeScale: dir * speed,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    lenis.on("scroll", onScroll);
    return () => lenis.off("scroll", onScroll);
  }, [lenis, prefersReducedMotion]);

  const handleMouseEnter = () => {
    if (tweenRef.current) tweenRef.current.pause();
  };

  const handleMouseLeave = () => {
    if (tweenRef.current) tweenRef.current.play();
  };

  const renderGroup = (keyPrefix) => (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((item, idx) => (
        <div key={`${keyPrefix}-${idx}`} className="flex items-center gap-8">
          <span
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.02em] text-transparent transition-colors duration-300 hover:text-[var(--primary)]"
            style={{ WebkitTextStroke: "1.2px rgba(184, 122, 26, 0.55)" }}
          >
            {item}
          </span>
          <svg
            className="h-5 w-5 shrink-0 text-[var(--primary)]"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z" />
          </svg>
        </div>
      ))}
    </div>
  );

  return (
    <section
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-[var(--bg)] py-10 md:py-14 select-none"
      aria-label="Subjects Marquee"
    >
      <div ref={trackRef} className="flex w-max">
        {renderGroup("a")}
        {renderGroup("b")}
      </div>
    </section>
  );
}
