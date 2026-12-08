import { ClipboardCheck, GraduationCap, Laptop, Star, Users } from "lucide-react";
import { siteContent } from "../data/content";
import Button from "../components/Button";
import Reveal from "../components/Reveal";
import SplitText from "../components/SplitText";

const FEATURE_ICONS = {
  GraduationCap,
  Users,
  ClipboardCheck,
  Laptop,
};

export default function WhyChooseUs() {
  const {
    eyebrow,
    title,
    accent,
    titleAfter,
    description,
    ctaLabel,
    ratingBadge,
    ratingLabel,
    features,
  } = siteContent.pages.home.whyChooseUs;

  return (
    <section
      className="relative w-full py-16 md:py-24 px-5 sm:px-8 lg:px-12 text-[var(--on-dark)]"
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

      <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Sticky Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-[100px] lg:self-start">
          <span className="mb-3 inline-block text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            {eyebrow}
          </span>

          <h2 className="font-serif text-[var(--on-dark)]">
            <SplitText text={title} mode="words" stagger={0.05} />{" "}
            <span className="italic font-medium text-[var(--primary)]">
              <SplitText text={accent} mode="words" delay={0.14} stagger={0.05} />
            </span>{" "}
            <SplitText text={titleAfter} mode="words" delay={0.22} stagger={0.05} />
          </h2>

          <Reveal delay={0.15}>
            <p className="mt-5 max-w-md text-base text-[var(--on-dark-muted)]">
              {description}
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button to="/about" variant="primary">
                {ctaLabel}
              </Button>

              <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--dark-border)] bg-[var(--dark-card)] px-4 py-2">
                <Star className="h-4 w-4 fill-[var(--primary)] text-[var(--primary)]" />
                <span className="font-serif text-sm font-bold text-[var(--on-dark)]">
                  {ratingBadge}
                </span>
                <span className="text-xs text-[var(--on-dark-muted)]">
                  {ratingLabel}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Student Photo Collage to balance left column height */}
          <div className="mt-8 hidden lg:grid grid-cols-2 gap-3">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=80"
              alt="Group study"
              loading="lazy"
              width="300"
              height="200"
              className="aspect-[4/3] w-full rounded-[16px] border border-[var(--dark-border)] object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=80"
              alt="Focused student"
              loading="lazy"
              width="300"
              height="200"
              className="aspect-[4/3] w-full rounded-[16px] border border-[var(--dark-border)] object-cover"
            />
          </div>
        </div>

        {/* Right Sticky Stacked Cards Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {features.map((feat, idx) => {
            const Icon = FEATURE_ICONS[feat.icon];
            const stickyTop = 100 + idx * 20;
            return (
              <div
                key={feat.number}
                className="lg:sticky"
                style={{ top: `${stickyTop}px`, zIndex: idx + 1 }}
              >
                <div className="rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-7 sm:p-9 shadow-[var(--shadow-lg)] transition-colors hover:bg-[var(--dark-card-hover)]">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-gradient text-white">
                      {Icon && <Icon className="h-5 w-5" />}
                    </div>
                    <span className="font-serif text-4xl font-bold leading-none text-[var(--primary)]/25 select-none">
                      {feat.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[var(--on-dark)]">
                    {feat.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--on-dark-muted)]">
                    {feat.description}
                  </p>

                  <div className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full bg-gold-gradient"
                      style={{ width: `${(idx + 1) * 25}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
