import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteContent } from "../../data/content";
import Reveal from "../../components/Reveal";
import SmartImage from "../../components/SmartImage";

export default function FacultySpotlight() {
  const s = siteContent.pages.faculty.spotlight;

  return (
    <section className="relative bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
      <div className="mx-auto grid max-w-[1680px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Arch Portrait */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[380px]">
            <div
              aria-hidden="true"
              className="absolute -top-4 -left-4 h-full w-full rounded-t-full rounded-b-[40px] border-[1.5px] border-[var(--primary)]/45"
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-[40px] shadow-[var(--shadow-lg)]">
              <SmartImage
                src="/images/teacher-students.webp"
                alt={s.name}
                width="760"
                height="950"
                fallbackEmoji="👨‍🏫"
                onLoadCallback={() => ScrollTrigger.refresh()}
                className="h-full w-full"
              />
            </div>
          </div>
        </div>

        {/* Right: Bio & Quote */}
        <div className="lg:col-span-7">
          <Reveal>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary)]">
              {s.eyebrow}
            </span>
            <h2 className="mt-3 font-serif text-[var(--heading)]">{s.name}</h2>
            <p className="mt-1 text-sm font-medium text-[var(--muted)]">{s.role}</p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-8 relative">
              <span
                aria-hidden="true"
                className="font-serif text-6xl leading-none text-[var(--primary)]/35 select-none"
              >
                &ldquo;
              </span>
              <blockquote className="-mt-4 font-serif italic text-2xl sm:text-3xl leading-relaxed text-[var(--heading)]">
                {s.quote}
              </blockquote>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {s.credentials.map((cred) => (
                <span
                  key={cred}
                  className="rounded-full border border-[rgba(217,150,43,0.28)] bg-[var(--surface)] px-4 py-1.5 text-xs font-medium text-[var(--heading)] shadow-[var(--shadow-sm)]"
                >
                  {cred}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.28}>
            <p className="mt-8 font-serif italic text-2xl text-[var(--primary-dark)]">
              — {s.signature}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
