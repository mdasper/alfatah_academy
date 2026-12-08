import { siteContent } from "../../data/content";
import Button from "../../components/Button";
import Card from "../../components/Card";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/SectionHeading";

export default function QuickFAQ() {
  const faqs = siteContent.pages.contact.quickFaq;

  return (
    <section className="relative bg-[var(--bg)] py-[72px] md:py-[130px] px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          eyebrow="Quick Answers"
          title="Before You"
          accent="Visit"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {faqs.map((item, idx) => (
            <Reveal key={item.q} delay={idx * 0.08}>
              <Card className="h-full p-7">
                <h3 className="font-serif text-xl font-semibold text-[var(--heading)]">
                  {item.q}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text)]">
                  {item.a}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button to="/courses" variant="secondary">
            View Full Courses FAQ
          </Button>
        </div>
      </div>
    </section>
  );
}
