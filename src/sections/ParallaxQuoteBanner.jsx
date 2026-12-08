import Button from "../components/Button";
import Reveal from "../components/Reveal";

export default function ParallaxQuoteBanner() {
  return (
    <section className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden bg-[#2B2118] py-20 px-5 sm:px-8">
      <img
        src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1600&q=80"
        alt="Students studying at Alfatah Academy"
        loading="lazy"
        width="1600"
        height="900"
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#2B2118]/90 via-[#2B2118]/75 to-[#2B2118]/90"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)] backdrop-blur-md">
            ✨ Our Promise
          </span>
          <h2 className="mt-6 font-serif italic text-2xl sm:text-4xl lg:text-5xl leading-snug text-white">
            &ldquo;Every student has the potential to lead—our role is to give
            them the clarity, discipline, and confidence to shine.&rdquo;
          </h2>
          <div className="mt-8">
            <Button to="/contact" variant="primary">
              Book a Free Demo Class
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
