import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteContent } from "../../data/content";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import Card from "../../components/Card";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

export default function JourneyTimeline() {
  const { eyebrow, title, accent, milestones } = siteContent.pages.about.timeline;
  const lineRef = useRef(null);
  const containerRef = useRef(null);
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (prefersReducedMotion || !lineRef.current || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section className="relative bg-[var(--bg)] py-[72px] md:py-[150px] px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeading eyebrow={eyebrow} title={title} accent={accent} />

        <div ref={containerRef} className="relative mt-16">
          {/* Vertical track & scrubbed gold line */}
          <div className="absolute top-0 bottom-0 left-4 w-[2px] bg-[rgba(217,150,43,0.16)] md:left-1/2 md:-translate-x-1/2">
            <div
              ref={lineRef}
              className="h-full w-full origin-top bg-gold-gradient"
            />
          </div>

          <div className="space-y-12">
            {milestones.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.year}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Pulsing gold dot */}
                  <div className="absolute top-6 left-4 z-10 -translate-x-1/2 md:left-1/2">
                    <span className="relative flex h-4 w-4">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--primary)] opacity-60" />
                      <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-[var(--bg)] bg-gold-gradient" />
                    </span>
                  </div>

                  {/* Content Card */}
                  <div
                    className={`pl-12 md:pl-0 md:w-[45%] ${
                      isLeft ? "md:pr-10 md:text-right" : "md:pl-10 md:text-left"
                    }`}
                  >
                    <Reveal delay={idx * 0.06}>
                      <Card className="p-6 sm:p-8">
                        <span className="font-serif text-3xl font-bold text-[var(--primary)]">
                          {item.year}
                        </span>
                        <h3 className="mt-2 font-serif text-xl font-semibold text-[var(--on-dark)]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--on-dark-muted)]">
                          {item.text}
                        </p>
                      </Card>
                    </Reveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
