import { motion } from "framer-motion";
import { Eye, Target } from "lucide-react";
import { siteContent } from "../../data/content";
import { REVEAL_EASE } from "../../animations/easings";

const ICONS = { Eye, Target };

export default function VisionMission() {
  const { eyebrow, title, accent, items } = siteContent.pages.about.visionMission;

  return (
    <section
      className="relative w-full overflow-hidden py-16 md:py-24 px-5 sm:px-8 lg:px-12 text-[var(--on-dark)]"
      style={{
        background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(#D9962B 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            {eyebrow}
          </span>
          <h2 className="mt-2 font-serif text-[var(--on-dark)]">
            {title}{" "}
            <span className="italic font-medium text-[var(--primary)]">
              {accent}
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {items.map((item, idx) => {
            const Icon = ICONS[item.icon];
            const fromX = idx === 0 ? -30 : 30;
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, x: fromX }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.7, ease: REVEAL_EASE }}
                className="relative h-full rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-8 sm:p-10 shadow-[var(--shadow-lg)] transition-colors hover:bg-[var(--dark-card-hover)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-6 right-8 font-serif text-7xl font-bold text-[var(--primary)]/15 select-none"
                >
                  {item.number}
                </span>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-gradient text-white">
                  {Icon && <Icon className="h-6 w-6" />}
                </div>

                <h3 className="mt-6 font-serif text-2xl font-semibold text-[var(--on-dark)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[var(--on-dark-muted)]">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
