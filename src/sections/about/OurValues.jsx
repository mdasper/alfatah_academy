import { Award, Compass, Heart, ShieldCheck } from "lucide-react";
import { siteContent } from "../../data/content";
import Card from "../../components/Card";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/SectionHeading";

const VALUE_ICONS = {
  Compass,
  Award,
  Heart,
  ShieldCheck,
};

export default function OurValues() {
  const { eyebrow, title, accent, items } = siteContent.pages.about.values;

  return (
    <section
      className="relative py-[72px] md:py-[140px] px-4 sm:px-6 lg:px-8"
      style={{
        background: "linear-gradient(180deg, #FBF6EE 0%, #F6E9DC 100%)",
      }}
    >
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading eyebrow={eyebrow} title={title} accent={accent} />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((val, idx) => {
            const Icon = VALUE_ICONS[val.icon];
            return (
              <Reveal key={val.title} delay={idx * 0.08}>
                <Card className="h-full p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary)]/12 text-[var(--primary-dark)]">
                    {Icon && <Icon className="h-5 w-5" />}
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-[var(--heading)]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text)]">
                    {val.text}
                  </p>
                  {/* Gold underline that grows on hover */}
                  <div className="mt-6 h-[2px] w-8 rounded-full bg-gold-gradient transition-all duration-500 group-hover:w-full" />
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
