import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, HeartHandshake, Users } from "lucide-react";
import { useReducedMotion } from "../../lib/motion";
import Reveal from "../../components/Reveal";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    number: "01",
    title: "Structured Learning Programmes",
    icon: BookOpen,
    text: "Well-organised online tuition across Grade 4 to Grade 12, aligned with CBSE, Tamil Nadu State Board, ICSE, and IGCSE.",
  },
  {
    number: "02",
    title: "Experienced Faculty",
    icon: Users,
    text: "Dedicated educators across Mathematics, Sciences, Social Science, Commerce, Languages, and Skill Development.",
  },
  {
    number: "03",
    title: "Personalised Academic Support",
    icon: HeartHandshake,
    text: "Individual attention so every student builds clarity, confidence, and steady academic progress.",
  },
];

export default function VisionMission() {
  const lineRef = useRef(null);
  const wrapRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !lineRef.current || !wrapRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 75%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      className="relative w-full py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]"
      style={{ background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)" }}
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            🎓 How We Teach
          </span>
          <h2 className="mt-2 font-serif text-[var(--on-dark)]">
            Our Three{" "}
            <span className="italic font-medium text-[var(--primary)]">Pillars</span>
          </h2>
        </div>

        <div ref={wrapRef} className="relative mt-14 pl-8 md:pl-12">
          {/* Vertical gold line drawing on scroll */}
          <div className="absolute top-0 bottom-0 left-3 w-[2px] bg-white/10">
            <div ref={lineRef} className="h-full w-full origin-top bg-gold-gradient" />
          </div>

          <div className="space-y-8">
            {PILLARS.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div key={p.number} className="relative">
                  <span className="absolute -left-8 md:-left-12 top-7 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#1F1812] bg-gold-gradient shadow-[var(--shadow-glow)]" />
                  <Reveal delay={idx * 0.08}>
                    <div className="rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-8 shadow-[var(--shadow-lg)]">
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient text-white">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-serif text-4xl font-bold text-[var(--primary)]/25">
                          {p.number}
                        </span>
                      </div>
                      <h3 className="mt-5 font-serif text-2xl font-semibold text-white">
                        {p.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[var(--on-dark-muted)]">{p.text}</p>
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
