import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { siteContent } from "../../data/content";
import { LUXURY_EASE } from "../../animations/easings";
import Button from "../../components/Button";
import Card from "../../components/Card";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/SectionHeading";

export default function CourseFAQ() {
  const items = siteContent.faq;
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative bg-[var(--bg-soft)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
      <div className="mx-auto grid max-w-[1680px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column */}
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Common Questions"
            title="Frequently Asked"
            accent="Questions"
            align="left"
          />

          <Reveal delay={0.15}>
            <Card className="mt-10 p-8">
              <h3 className="font-serif text-2xl font-semibold text-[var(--on-dark)]">
                Still have questions?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--on-dark-muted)]">
                Please contact us and our team will share the details for your grade, board, or course.
              </p>
              <div className="mt-6">
                <Button to="/contact" variant="primary">
                  Enquire Now
                </Button>
              </div>
            </Card>
          </Reveal>
        </div>

        {/* Right Column: Accordion */}
        <div className="lg:col-span-7 space-y-4">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-[20px] border bg-[var(--surface)] transition-all duration-300 ${
                  isOpen
                    ? "border-l-4 border-l-[var(--primary)] border-[rgba(217,150,43,0.3)] shadow-[var(--shadow-md)]"
                    : "border-[rgba(217,150,43,0.18)] shadow-[var(--shadow-sm)]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  data-cursor="hover"
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-serif text-lg font-semibold text-[var(--heading)]">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(217,150,43,0.28)] text-[var(--primary-dark)] transition-transform duration-300 ${
                      isOpen ? "rotate-45 bg-[var(--primary)] text-white" : ""
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-[var(--text)]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
