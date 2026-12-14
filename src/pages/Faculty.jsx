import { siteContent } from "../data/content";
import PageHero from "../components/PageHero";
import FacultyDirectory from "../sections/faculty/FacultyDirectory";
import Button from "../components/Button";
import Card from "../components/Card";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function Faculty() {
  const hero = siteContent.pages.faculty.hero;

  return (
    <main id="main-content" className="relative w-full">
      <PageHero {...hero} />

      {/* 2. Our Faculty Promise (LIGHT) */}
      <section className="w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-center">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="✨ Our Promise" title="Our Faculty" accent="Promise" />
          <Reveal>
            <p className="mt-6 font-serif italic text-2xl text-[var(--heading)]">
              &ldquo;{siteContent.brand.mission}&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3. Department Explorer (DARK) */}
      <FacultyDirectory />

      {/* 4. How We Support Every Student (LIGHT) */}
      <section className="w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
        <div className="mx-auto max-w-[1680px]">
          <SectionHeading
            eyebrow="💛 Personalised Support"
            title="How We Support"
            accent="Every Student"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: "Structured Programmes",
                text: "Clear, organised online lessons aligned with your school board.",
              },
              {
                title: "Experienced Faculty",
                text: "Dedicated educators across Mathematics, Sciences, Languages, and Skills.",
              },
              {
                title: "Personalised Attention",
                text: "Support tailored to each student's pace and learning goals.",
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <Card className="h-full p-7">
                  <h3 className="font-serif text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--on-dark-muted)]">{item.text}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Teach With Us (DARK) */}
      <section
        className="w-full py-16 md:py-20 px-[clamp(16px,4vw,64px)] text-center text-[var(--on-dark)]"
        style={{ background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)" }}
      >
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
            Teach With {siteContent.brand.shortName}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--on-dark-muted)]">
            Passionate about online teaching? Connect with our academic team.
          </p>
          <div className="mt-6">
            <Button to="/contact" variant="primary">
              Enquire Now
            </Button>
          </div>
        </div>
      </section>

      {/* 6. Final Light Band before Dark Footer */}
      <section className="w-full bg-[var(--bg-soft)] py-14 px-[clamp(16px,4vw,64px)] text-center">
        <p className="font-serif italic text-xl text-[var(--heading)]">
          {siteContent.brand.signOff}
        </p>
      </section>
    </main>
  );
}
