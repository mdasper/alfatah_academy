import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useMediaQuery } from "../hooks/useMediaQuery";
import SectionHeading from "../components/SectionHeading";

const ROW_1 = [
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=500&q=80",
];

const ROW_2 = [
  "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=500&q=80",
];

export default function MomentsMarquee() {
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (prefersReducedMotion || !row1Ref.current || !row2Ref.current) return;

    const ctx = gsap.context(() => {
      gsap.to(row1Ref.current, {
        xPercent: -50,
        duration: 32,
        ease: "none",
        repeat: -1,
      });
      gsap.fromTo(
        row2Ref.current,
        { xPercent: -50 },
        {
          xPercent: 0,
          duration: 34,
          ease: "none",
          repeat: -1,
        }
      );
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section className="relative w-full overflow-hidden bg-[var(--bg)] py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="📸 Campus & Online"
          title="Moments at"
          accent="Alfatah"
        />
      </div>

      <div className="mt-12 space-y-5">
        {/* Row 1 */}
        <div ref={row1Ref} className="flex w-max gap-5">
          {[...ROW_1, ...ROW_1].map((src, idx) => (
            <div
              key={`r1-${idx}`}
              className="group h-44 w-64 shrink-0 overflow-hidden rounded-[20px] border border-[rgba(217,150,43,0.28)] shadow-[var(--shadow-sm)] sm:h-52 sm:w-72"
            >
              <img
                src={src}
                alt="Alfatah Academy classroom moment"
                loading="lazy"
                width="480"
                height="340"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div ref={row2Ref} className="flex w-max gap-5">
          {[...ROW_2, ...ROW_2].map((src, idx) => (
            <div
              key={`r2-${idx}`}
              className="group h-44 w-64 shrink-0 overflow-hidden rounded-[20px] border border-[rgba(217,150,43,0.28)] shadow-[var(--shadow-sm)] sm:h-52 sm:w-72"
            >
              <img
                src={src}
                alt="Alfatah Academy student learning"
                loading="lazy"
                width="480"
                height="340"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
