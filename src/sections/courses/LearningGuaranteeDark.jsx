import { CheckCircle2, ShieldCheck } from "lucide-react";
import Button from "../../components/Button";
import Reveal from "../../components/Reveal";

const GUARANTEE_POINTS = [
  "Free 1-on-1 diagnostic assessment before batch placement",
  "Weekly topic tests with detailed parent feedback",
  "Small batches (8–14 students) for personal attention",
  "Full recorded replays for every live online session",
];

export default function LearningGuaranteeDark() {
  return (
    <section
      className="relative w-full overflow-hidden py-16 md:py-24 px-5 sm:px-8 lg:px-12 text-[var(--on-dark)]"
      style={{
        background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)",
      }}
    >
      <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
              🛡️ Our Commitment
            </span>
            <h2 className="mt-2 font-serif text-[var(--on-dark)]">
              Our Learning{" "}
              <span className="italic font-medium text-[var(--primary)]">
                Guarantee
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-base text-[var(--on-dark-muted)]">
              We stand behind every student&apos;s progress with structured
              mentorship, transparent reporting, and measurable confidence.
            </p>

            <ul className="mt-7 space-y-3">
              {GUARANTEE_POINTS.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-3 text-sm sm:text-base text-[var(--on-dark)]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button to="/contact" variant="primary">
                Book Free Demo Class
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <Reveal delay={0.12}>
            <div className="flex flex-col items-center rounded-[28px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-10 text-center shadow-[var(--shadow-glow)]">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gold-gradient text-white shadow-[var(--shadow-glow)]">
                <ShieldCheck className="h-10 w-10" />
              </div>
              <p className="mt-5 font-serif text-3xl font-bold text-[var(--on-dark)]">
                95%+
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[var(--primary-light)]">
                Student Success Rate
              </p>
              <p className="mt-3 text-xs text-[var(--on-dark-muted)]">
                Backed by 20+ vetted educators across Class 1–12
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
