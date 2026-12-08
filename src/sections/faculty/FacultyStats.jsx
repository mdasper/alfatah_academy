import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, GraduationCap, Trophy, Users } from "lucide-react";
import { siteContent } from "../../data/content";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import Card from "../../components/Card";

gsap.registerPlugin(ScrollTrigger);

const ICONS = { GraduationCap, Trophy, BookOpen, Users };

function FacultyStatCard({ stat }) {
  const [val, setVal] = useState(stat.value);
  const ref = useRef(null);
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const Icon = ICONS[stat.icon];

  useEffect(() => {
    if (prefersReducedMotion || !ref.current) return;
    const counter = { v: 0 };
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        v: stat.value,
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          once: true,
        },
        onUpdate: () => setVal(Math.round(counter.v)),
      });
    }, ref);
    return () => ctx.revert();
  }, [stat.value, prefersReducedMotion]);

  return (
    <div ref={ref}>
      <Card className="p-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary)]/12 text-[var(--primary-dark)]">
          {Icon && <Icon className="h-5 w-5" />}
        </div>
        <div className="mt-4 font-serif text-3xl sm:text-4xl font-bold text-[var(--heading)] tabular-nums">
          {val}
          <span className="text-[var(--primary)]">{stat.suffix}</span>
        </div>
        <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
          {stat.label}
        </p>
      </Card>
    </div>
  );
}

export default function FacultyStats() {
  const stats = siteContent.pages.faculty.stats;

  return (
    <section className="relative bg-[var(--bg-soft)] py-[72px] md:py-[120px] px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px] grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {stats.map((s) => (
          <FacultyStatCard key={s.label} stat={s} />
        ))}
      </div>
    </section>
  );
}
