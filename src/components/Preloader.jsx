import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useLenis } from "../hooks/useLenis";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useReducedMotion } from "../lib/motion";
import { siteContent } from "../data/content";

const BRAND_LETTERS = siteContent.brand.shortName.split("");

export default function Preloader() {
  const { lenis, introComplete, setIntroComplete } = useLenis();
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const [shouldRender, setShouldRender] = useState(() => !introComplete);
  const [percent, setPercent] = useState(0);

  const rootRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const contentRef = useRef(null);
  const logoWrapRef = useRef(null);
  const ringRef = useRef(null);
  const lineRef = useRef(null);
  const taglineRef = useRef(null);

  useEffect(() => {
    if (!shouldRender) return;

    if (lenis) lenis.stop();

    const finishIntro = () => {
      setIntroComplete(true);
      if (lenis) lenis.start();
      setShouldRender(false);
    };

    if (prefersReducedMotion || isMobile) {
      const ctx = gsap.context(() => {
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.45,
          delay: isMobile ? 0.9 : 0.15,
          ease: "power2.out",
          onComplete: finishIntro,
        });
      }, rootRef);
      return () => ctx.revert();
    }

    const ctx = gsap.context(() => {
      const ring = ringRef.current;
      if (ring) {
        const len = ring.getTotalLength ? ring.getTotalLength() : 320;
        gsap.set(ring, { strokeDasharray: len, strokeDashoffset: len });
      }

      const letters = contentRef.current?.querySelectorAll(".brand-letter") || [];
      gsap.set(logoWrapRef.current, { scale: 0.8, opacity: 0 });
      gsap.set(letters, { y: "110%", opacity: 0 });
      gsap.set(lineRef.current, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(taglineRef.current, { y: 12, opacity: 0 });

      const counterObj = { val: 0 };
      const tl = gsap.timeline();

      // 0.0s: Logo scales 0.8 -> 1 + gold ring draws
      tl.to(
        logoWrapRef.current,
        { scale: 1, opacity: 1, duration: 0.55, ease: "power3.out" },
        0
      ).to(
        ring,
        { strokeDashoffset: 0, duration: 0.8, ease: "power3.out" },
        0.05
      );

      // 0.25s: Brand name "Alfath" letter-by-letter masked slide-up
      tl.to(
        letters,
        { y: "0%", opacity: 1, duration: 0.55, stagger: 0.045, ease: "power3.out" },
        0.25
      );

      // 0.55s: Progress line + 0->100 counter
      tl.to(
        lineRef.current,
        { scaleX: 1, duration: 1.0, ease: "power2.inOut" },
        0.55
      ).to(
        counterObj,
        {
          val: 100,
          duration: 1.0,
          ease: "power2.inOut",
          onUpdate: () => setPercent(Math.round(counterObj.val)),
        },
        0.55
      );

      // 1.1s: Tagline fades in
      tl.to(
        taglineRef.current,
        { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
        1.1
      );

      // 1.65s: Logo & text move up and fade
      tl.to(
        contentRef.current,
        { opacity: 0, y: -16, duration: 0.3, ease: "power2.in" },
        1.65
      );

      // 1.85s: Split curtain opens (total <= 2.4s)
      tl.add(() => setIntroComplete(true), 1.88);
      tl.to(
        leftPanelRef.current,
        { xPercent: -100, duration: 0.55, ease: "power4.inOut" },
        1.85
      ).to(
        rightPanelRef.current,
        {
          xPercent: 100,
          duration: 0.55,
          ease: "power4.inOut",
          onComplete: finishIntro,
        },
        1.85
      );
    }, rootRef);

    return () => {
      ctx.revert();
      if (lenis) lenis.start();
    };
  }, [shouldRender, lenis, prefersReducedMotion, setIntroComplete]);

  if (!shouldRender) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9995] flex items-center justify-center overflow-hidden"
      aria-label={`Welcome to ${siteContent.brand.name}`}
    >
      {/* Split curtain halves (Dark Espresso) */}
      <div
        ref={leftPanelRef}
        className="absolute inset-y-0 left-0 w-1/2 bg-[#1F1812]"
      />
      <div
        ref={rightPanelRef}
        className="absolute inset-y-0 right-0 w-1/2 bg-[#1F1812]"
      />

      {/* Dotted texture & pulsing gold radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(#D9962B 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(217,150,43,0.28)_0%,transparent_70%)] blur-3xl animate-pulse"
      />

      {/* Center Content */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
        <div ref={logoWrapRef} className="relative mb-6 flex h-28 w-28 items-center justify-center">
          <svg
            className="absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 112 112"
            fill="none"
            aria-hidden="true"
          >
            <circle
              ref={ringRef}
              cx="56"
              cy="56"
              r="52"
              stroke="#D9962B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          <img
            src={siteContent.brand.logo}
            alt={`${siteContent.brand.name} Logo`}
            width="88"
            height="88"
            className="h-22 w-22 rounded-full object-cover shadow-[var(--shadow-glow)]"
          />
        </div>

        <h1 className="font-serif text-[38px] md:text-[54px] font-semibold tracking-[-0.02em] leading-none text-white">
          {BRAND_LETTERS.map((char, idx) => (
            <span key={idx} className="inline-block overflow-hidden align-bottom">
              <span
                className={`brand-letter inline-block ${
                  idx === 0 ? "text-[var(--primary-light)]" : ""
                }`}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-6 flex flex-col items-center gap-2">
          <div className="h-[1.5px] w-[220px] overflow-hidden rounded-full bg-white/15">
            <div ref={lineRef} className="h-full w-full bg-gold-gradient" />
          </div>
          <span className="text-xs font-medium tracking-[0.18em] text-[var(--primary-light)] tabular-nums">
            {percent}%
          </span>
        </div>

        <p
          ref={taglineRef}
          className="mt-3 text-xs uppercase tracking-[0.2em] text-[var(--on-dark-muted)]"
        >
          {siteContent.brand.tagline}
        </p>
      </div>
    </div>
  );
}
