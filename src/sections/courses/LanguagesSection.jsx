import { siteContent } from "../../data/content";
import Button from "../../components/Button";
import Card from "../../components/Card";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/SectionHeading";
import SmartImage from "../../components/SmartImage";

export default function LanguagesSection() {
  return (
    <section className="relative w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
      <div className="mx-auto max-w-[1680px]">
        <SectionHeading
          eyebrow="🗣️ Language Programmes"
          title="Languages We"
          accent="Teach"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteContent.languages.map((lang, idx) => (
            <Reveal key={lang.id} delay={idx * 0.06}>
              <Card className="flex h-full flex-col justify-between overflow-hidden p-5">
                <div>
                  <div className="aspect-[16/10] overflow-hidden rounded-[16px]">
                    <SmartImage
                      src={lang.image}
                      alt={`${lang.name} Language Course`}
                      width="500"
                      height="320"
                      className="h-full w-full"
                    />
                  </div>
                  <p
                    className="mt-4 font-serif text-2xl font-bold text-[var(--primary)] transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_12px_rgba(217,150,43,0.45)]"
                    dir={lang.dir}
                    lang={lang.lang}
                  >
                    {lang.nativeName}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-white">
                    {lang.name}
                  </h3>
                  <p className="mt-2 text-xs text-[var(--on-dark-muted)]">
                    {lang.short}
                  </p>
                </div>

                <div className="mt-5">
                  <Button
                    to={`/contact?programme=Language%20Courses&course=${encodeURIComponent(lang.name)}`}
                    variant="primary"
                    className="w-full !py-2.5 !text-xs"
                  >
                    Enquire Now
                  </Button>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
