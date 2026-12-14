import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useLenis } from "../hooks/useLenis";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { siteContent } from "../data/content";

const BRAND_LETTERS = siteContent.brand.shortName.split("");

export default function Preloader() {
  const { lenis, introComplete, setIntroComplete } = useLenis();
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [shouldRender, setShouldRender] = useState(() => !introComplete);
  const [percent, setPercent] = useState(0);

  const rootRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const contentRef = useRef(null);
  const capRef = useRef(null);
  const lineRef = useRef(null);
  const taglineRef = useRef(null);

  useEffect(() => {
    if (!shouldRender) return;

    if (lenis) {
      lenis.stop();
    }

    const finishIntro = () => {
      sessionStorage.setItem("alfatah_intro", "1");
      setIntroComplete(true);
      if (lenis) lenis.start();
      setShouldRender(false);
    };

    if (prefersReducedMotion) {
      const ctx = gsap.context(() => {
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.6,
          delay: 0.2,
          ease: "power2.out",
          onComplete: finishIntro,
        });
      }, rootRef);
      return () => ctx.revert();
    }

    const ctx = gsap.context(() => {
      const capPaths = capRef.current?.querySelectorAll(".cap-stroke") || [];
      capPaths.forEach((path) => {
        const len = path.getTotalLength ? path.getTotalLength() : 120;
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      const letters = contentRef.current?.querySelectorAll(".brand-letter") || [];
      gsap.set(letters, { y: "115%", opacity: 0 });
      gsap.set(lineRef.current, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(taglineRef.current, { y: 14, opacity: 0 });

      const counterObj = { val: 0 };
      const tl = gsap.timeline();

      // a) 0.0s: Graduation-cap SVG draws itself
      tl.to(
        capPaths,
        {
          strokeDashoffset: 0,
          duration: 1.0,
          ease: "power3.out",
          stagger: 0.08,
        },
        0
      );

      // b) 0.4s: "Alfatah Academy" reveals letter by letter
      tl.to(
        letters,
        {
          y: "0%",
          opacity: 1,
          duration: 0.7,
          stagger: 0.05,
          ease: "power3.out",
        },
        0.4
      );

      // c) 1.0s: 240px gold progress line fills + counter 0 -> 100%
      tl.to(
        lineRef.current,
        {
          scaleX: 1,
          duration: 1.4,
          ease: "power2.inOut",
        },
        1.0
      ).to(
        counterObj,
        {
          val: 100,
          duration: 1.4,
          ease: "power2.inOut",
          onUpdate: () => setPercent(Math.round(counterObj.val)),
        },
        1.0
      );

      // d) 2.0s: Tagline fades in
      tl.to(
        taglineRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
        },
        2.0
      );

      // Fade center content slightly before split
      tl.to(
        contentRef.current,
        {
          opacity: 0,
          y: -12,
          duration: 0.35,
          ease: "power2.in",
        },
        2.45
      );

      // e) 2.6s: Screen splits into two halves (left & right)
      tl.add(() => {
        setIntroComplete(true);
      }, 2.65);

      tl.to(
        leftPanelRef.current,
        {
          xPercent: -100,
          duration: 0.9,
          ease: "power4.inOut",
        },
        2.6
      ).to(
        rightPanelRef.current,
        {
          xPercent: 100,
          duration: 0.9,
          ease: "power4.inOut",
          onComplete: finishIntro,
        },
        2.6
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
      aria-label="Welcome to Alfatah Academy"
    >
      {/* Split curtain halves */}
      <div
        ref={leftPanelRef}
        className="absolute inset-y-0 left-0 w-1/2 bg-[var(--bg)]"
      />
      <div
        ref={rightPanelRef}
        className="absolute inset-y-0 right-0 w-1/2 bg-[var(--bg)]"
      />

      {/* Soft drifting gold blobs behind */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-drift-slow absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(237,187,99,0.28)_0%,transparent_70%)] blur-3xl" />
        <div className="animate-drift-reverse absolute -bottom-24 -right-24 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(217,150,43,0.22)_0%,transparent_70%)] blur-3xl" />
      </div>

      {/* Center orchestrated content */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
        {/* Client Logo */}
        <div ref={capRef} className="mb-6">
          <img
            src={siteContent.brand.logo}
            alt={`${siteContent.brand.name} Logo`}
            width="96"
            height="96"
            className="h-24 w-24 rounded-2xl border-2 border-[rgba(217,150,43,0.45)] object-cover shadow-[var(--shadow-glow)]"
          />
        </div>

        {/* Brand name: Playfair Display, "A" in gold */}
        <h1 className="font-serif text-[36px] md:text-[56px] font-semibold tracking-[-0.02em] leading-none text-[var(--heading)]">
          {BRAND_LETTERS.map((char, idx) => (
            <span key={idx} className="inline-block overflow-hidden align-bottom">
              <span
                className={`brand-letter inline-block ${
                  idx === 0 ? "text-[var(--primary)]" : ""
                }`}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            </span>
          ))}
        </h1>

        {/* 240px gold progress line + tabular counter */}
        <div className="mt-7 flex flex-col items-center gap-2.5">
          <div className="h-[1.5px] w-[240px] overflow-hidden rounded-full bg-[rgba(217,150,43,0.18)]">
            <div
              ref={lineRef}
              className="h-full w-full bg-gold-gradient"
            />
          </div>
          <span className="text-xs font-medium tracking-[0.18em] text-[var(--muted)] tabular-nums">
            {percent}%
          </span>
        </div>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="mt-4 text-xs uppercase tracking-[0.26em] text-[var(--text)]"
        >
          {siteContent.brand.tagline}
        </p>
      </div>
    </div>
  );
}
