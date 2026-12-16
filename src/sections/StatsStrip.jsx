import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, Star, Trophy, Users, Video } from "lucide-react";
import { siteContent } from "../data/content";
import { useMediaQuery } from "../hooks/useMediaQuery";
import Card from "../components/Card";

gsap.registerPlugin(ScrollTrigger);

const STAT_ICONS = {
  GraduationCap,
  Video,
  Users,
  Trophy,
  Star,
};

function StatCard({ stat, isLast }) {
  const [displayValue, setDisplayValue] = useState(
    stat.decimals > 0 ? stat.value.toFixed(stat.decimals) : stat.value.toLocaleString()
  );
  const cardRef = useRef(null);
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const Icon = STAT_ICONS[stat.icon];

  useEffect(() => {
    if (prefersReducedMotion || !cardRef.current) return;

    const counter = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        val: stat.value,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
          once: true,
        },
        onUpdate: () => {
          if (stat.decimals > 0) {
            setDisplayValue(counter.val.toFixed(stat.decimals));
          } else {
            setDisplayValue(Math.round(counter.val).toLocaleString());
          }
        },
      });
    }, cardRef);

    return () => ctx.revert();
  }, [stat.value, stat.decimals, prefersReducedMotion]);

  return (
    <div
      ref={cardRef}
      className={`h-full ${isLast ? "col-span-2 lg:col-span-1" : ""}`}
    >
      <Card className="flex h-full flex-col items-center justify-center p-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient text-white shadow-[var(--shadow-sm)]">
          {Icon && <Icon className="h-5 w-5" />}
        </div>

        <div className="mt-4 font-serif text-3xl sm:text-4xl font-bold text-[var(--on-dark)] tabular-nums">
          {displayValue}
          <span className="text-[var(--primary)]">{stat.suffix}</span>
        </div>

        <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--on-dark-muted)]">
          {stat.label}
        </p>
      </Card>
    </div>
  );
}

export default function StatsStrip() {
  const stats = siteContent.pages.home.stats;

  return (
    <section className="relative w-full overflow-hidden bg-[var(--bg-soft)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
      {/* Subtle photo collage backdrop */}
      <img
        src="/images/group-study.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.07]"
      />

      <div className="relative z-10 mx-auto max-w-[1680px]">
        <div className="grid grid-cols-2 items-stretch gap-4 sm:gap-6 lg:grid-cols-5">
          {stats.map((stat, idx) => (
            <StatCard
              key={stat.label}
              stat={stat}
              isLast={idx === stats.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
