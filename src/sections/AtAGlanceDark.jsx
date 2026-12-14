import { BookOpen, Globe, GraduationCap, Trophy, Users } from "lucide-react";
import { siteContent } from "../data/content";

const ICONS = { GraduationCap, Globe, Trophy, BookOpen, Users };

export default function AtAGlanceDark() {
  return (
    <section
      className="relative w-full overflow-hidden py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]"
      style={{ background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)" }}
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="grid grid-cols-2 items-stretch gap-4 sm:gap-6 lg:grid-cols-5">
          {siteContent.pages.home.stats.map((stat, idx) => {
            const Icon = ICONS[stat.icon];
            const isLast = idx === siteContent.pages.home.stats.length - 1;
            return (
              <div
                key={stat.label}
                className={`flex h-full flex-col items-center justify-center rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-6 text-center ${
                  isLast ? "col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient text-white">
                  {Icon && <Icon className="h-5 w-5" />}
                </div>
                <div className="mt-4 font-serif text-3xl sm:text-4xl font-bold text-white tabular-nums">
                  {stat.prefix || ""}
                  {stat.value}
                  <span className="text-[var(--primary)]">{stat.suffix}</span>
                </div>
                <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--on-dark-muted)]">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
