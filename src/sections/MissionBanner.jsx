import { siteContent } from "../data/content";
import Button from "../components/Button";
import Reveal from "../components/Reveal";

export default function MissionBanner() {
  return (
    <section className="relative w-full bg-[var(--bg-soft)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-dark)]">
            🎓 {siteContent.brand.shortName}
          </span>
          <h2 className="mt-4 font-serif italic text-2xl sm:text-4xl leading-snug text-[var(--heading)]">
            &ldquo;{siteContent.brand.mission}&rdquo;
          </h2>
          <div className="mt-8">
            <Button to="/contact" variant="primary">
              Enquire Now
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
