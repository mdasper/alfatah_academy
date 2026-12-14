import { siteContent } from "../../data/content";
import Button from "../../components/Button";
import Reveal from "../../components/Reveal";

export default function OurPromiseLight() {
  return (
    <section className="relative w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-center">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <h2 className="font-serif italic text-2xl sm:text-4xl text-[var(--heading)]">
            {siteContent.brand.signOff}
          </h2>
          <div className="mt-8">
            <Button to="/courses" variant="primary">
              Explore Courses
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
