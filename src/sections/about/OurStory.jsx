import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteContent } from "../../data/content";
import { LUXURY_EASE } from "../../animations/easings";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/SectionHeading";
import SmartImage from "../../components/SmartImage";

export default function OurStory() {
  const story = siteContent.pages.about.story;
  const containerRef = useRef(null);
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const secondaryY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section
      ref={containerRef}
      className="relative bg-[var(--bg)] py-[72px] md:py-[140px] px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Left: Arch photo + overlapping secondary image + glass badge */}
        <div className="relative lg:col-span-6 flex justify-center">
          <div className="relative w-full max-w-[440px]">
            {/* Gold offset outline */}
            <div
              aria-hidden="true"
              className="absolute -top-4 -left-4 h-full w-full rounded-t-full rounded-b-[40px] border-[1.5px] border-[var(--primary)]/45"
            />

            {/* Main arch image */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-[40px] shadow-[var(--shadow-lg)]">
              <SmartImage
                src="/images/teacher-students.jpg"
                alt={story.mainImageAlt}
                width="880"
                height="1100"
                fallbackEmoji="👩‍🏫"
                onLoadCallback={() => ScrollTrigger.refresh()}
                className="h-full w-full"
              />
            </div>

            {/* Overlapping secondary image (rotated 3deg) with subtle parallax */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: secondaryY }}
              className="absolute -bottom-6 -right-4 z-20 w-44 sm:w-52 rotate-3 overflow-hidden rounded-[20px] border-4 border-[var(--bg)] shadow-[var(--shadow-lg)] sm:-right-8"
            >
              <SmartImage
                src="/images/student-desk.jpg"
                alt={story.secondaryImageAlt}
                width="400"
                height="300"
                fallbackEmoji="📚"
                className="aspect-[4/3] w-full"
              />
            </motion.div>

            {/* Floating glass badge "Since 2014" */}
            <div className="absolute top-10 -right-4 z-20 rounded-full border border-[rgba(217,150,43,0.3)] bg-white/80 px-5 py-2.5 text-sm font-serif font-semibold text-[var(--heading)] shadow-[var(--shadow-md)] backdrop-blur-md sm:-right-8">
              {story.since}
            </div>
          </div>
        </div>

        {/* Right: Story copy + Founder quote + small stat row */}
        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow={story.eyebrow}
            title={story.title}
            accent={story.accent}
            align="left"
          />

          <div className="mt-8 space-y-5 text-base text-[var(--text)]">
            {story.paragraphs.map((p, idx) => (
              <Reveal key={idx} delay={idx * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.28}>
            <blockquote className="mt-8 border-l-2 border-[var(--primary)] pl-5">
              <p className="font-serif italic text-xl text-[var(--heading)]">
                {story.founderQuote}
              </p>
              <footer className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
                {story.founderName} — {story.founderRole}
              </footer>
            </blockquote>
          </Reveal>

          <Reveal delay={0.35}>
            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[rgba(217,150,43,0.2)] pt-6 text-sm font-semibold text-[var(--heading)]">
              {story.stats.map((item, idx) => (
                <div key={item} className="flex items-center gap-6">
                  <span>{item}</span>
                  {idx < story.stats.length - 1 && (
                    <span className="h-4 w-[1px] bg-[var(--primary)]/40" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
