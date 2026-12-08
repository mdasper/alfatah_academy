import { siteContent } from "../../data/content";
import Button from "../../components/Button";
import Reveal from "../../components/Reveal";

export default function JoinTeam() {
  const join = siteContent.pages.faculty.joinTeam;

  return (
    <section className="relative bg-[var(--bg)] py-[72px] md:py-[140px] px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[28px] border border-[rgba(217,150,43,0.28)] bg-[var(--surface)] p-8 shadow-[var(--shadow-lg)] sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary)]">
                {join.eyebrow}
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[var(--heading)]">
                {join.title}
              </h2>
              <p className="mt-4 max-w-xl text-base text-[var(--text)]">
                {join.text}
              </p>
              <div className="mt-8">
                <Button to="/contact" variant="primary">
                  {join.ctaLabel}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <img
                src={join.image}
                alt="Join Alfatah Academy Teaching Team"
                loading="lazy"
                width="600"
                height="450"
                className="aspect-[4/3] w-full rounded-[20px] object-cover shadow-[var(--shadow-md)]"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
