import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Laptop, Smartphone } from "lucide-react";
import { siteContent } from "../../data/content";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import Button from "../../components/Button";
import Reveal from "../../components/Reveal";

gsap.registerPlugin(ScrollTrigger);

export default function OnlineCoursesDark() {
  const { eyebrow, title, accent, titleAfter, subtitle, features, previews, plans } =
    siteContent.pages.courses.onlineDark;
  const [activePreview, setActivePreview] = useState(0);
  const sectionRef = useRef(null);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (!isDesktop || prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 20%",
        end: "+=600",
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            previews.length - 1,
            Math.floor(self.progress * previews.length)
          );
          setActivePreview(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isDesktop, prefersReducedMotion, previews.length]);

  const current = previews[activePreview];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#2B2118] py-[72px] md:py-[150px] px-4 sm:px-6 lg:px-8 text-[var(--bg)]"
    >
      {/* Faint gold grid & blurred glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(#D9962B 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(217,150,43,0.18)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px]">
        <div className="text-center max-w-2xl mx-auto">
          <span className="mb-3 inline-block text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            {eyebrow}
          </span>
          <h2 className="font-serif text-[var(--bg)]">
            {title}{" "}
            <span className="italic font-medium text-[var(--primary)]">
              {accent}
            </span>{" "}
            {titleAfter}
          </h2>
          <p className="mt-4 text-base text-[var(--bg-deep)]/80">{subtitle}</p>
        </div>

        {/* Mockup + Feature List */}
        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Laptop + Phone Mockup */}
          <div className="lg:col-span-7 relative flex justify-center">
            <div className="relative w-full max-w-[540px] rounded-[24px] border border-[rgba(217,150,43,0.3)] bg-[#1F1711] p-4 shadow-[var(--shadow-glow)]">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-[var(--primary-light)]">
                <span className="flex items-center gap-2">
                  <Laptop className="h-4 w-4" />
                  Alfatah Live Classroom
                </span>
                <span className="rounded-full bg-[var(--primary)]/20 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[var(--primary-light)]">
                  {current.badge}
                </span>
              </div>

              <div className="relative mt-4 overflow-hidden rounded-[16px]">
                <img
                  src="/images/online-laptop.webp"
                  alt={current.title}
                  loading="lazy"
                  width="640"
                  height="400"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1F1812]/90 via-[#1F1812]/35 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    {current.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--primary-light)]">
                    {current.subtitle}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    {previews.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setActivePreview(i)}
                        aria-label={`Preview ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                          i === activePreview
                            ? "w-8 bg-[var(--primary)]"
                            : "w-2 bg-white/35"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Overlapping Phone Mockup */}
              <div className="hidden sm:flex absolute -bottom-6 -right-4 w-40 flex-col rounded-[20px] border border-[rgba(217,150,43,0.35)] bg-[#1B140E] p-3 shadow-[var(--shadow-lg)]">
                <div className="flex items-center gap-1.5 text-[10px] text-[var(--primary-light)]">
                  <Smartphone className="h-3 w-3" />
                  Mobile App
                </div>
                <p className="mt-2 font-serif text-xs font-semibold text-white">
                  {current.title}
                </p>
                <span className="mt-1 text-[10px] text-white/60">
                  Replay Ready
                </span>
              </div>
            </div>
          </div>

          {/* Right: Feature List */}
          <div className="lg:col-span-5 space-y-4">
            {features.map((feat, idx) => (
              <Reveal key={feat} delay={idx * 0.08}>
                <div className="flex items-center gap-4 rounded-[18px] border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-gradient text-white">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="font-serif text-lg text-[var(--bg)]">
                    {feat}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 3 Online Course Price Cards */}
        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-3 items-center">
          {plans.map((plan, idx) => (
            <Reveal key={plan.name} delay={idx * 0.1}>
              <div
                className={`relative rounded-[24px] p-8 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1.5 ${
                  plan.popular
                    ? "border-2 border-[var(--primary)] bg-white/10 shadow-[var(--shadow-glow)] md:scale-105"
                    : "border border-white/15 bg-white/5"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gold-gradient px-4 py-1 text-xs font-semibold text-white shadow-[var(--shadow-sm)]">
                    Most Popular
                  </span>
                )}

                <span className="text-xs uppercase tracking-[0.16em] text-[var(--primary-light)]">
                  {plan.grade}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                  {plan.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-serif text-3xl font-bold text-[var(--primary-light)]">
                    {plan.price}
                  </span>
                  <span className="text-xs text-white/70">{plan.period}</span>
                </div>

                <ul className="mt-6 space-y-2.5 text-sm text-[var(--bg-deep)]/90">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Button to="/contact" variant="primary" className="w-full">
                    Enroll Now
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
