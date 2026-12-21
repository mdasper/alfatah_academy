import { siteContent } from "../../data/content";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/SectionHeading";
import SmartImage from "../../components/SmartImage";

export default function OurStory() {
  return (
    <section className="relative w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
      <div className="mx-auto grid max-w-[1680px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[400px]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-[40px] shadow-[var(--shadow-lg)]">
              <SmartImage
                src="/images/about-mission-tutor.jpg"
                alt="Indian student learning online with a tutor at Alfath"
                width="800"
                height="1000"
                className="h-full w-full"
              />
            </div>
            <div className="absolute -bottom-5 -right-4 w-44 rotate-3 overflow-hidden rounded-[20px] border-4 border-[var(--bg)] shadow-[var(--shadow-lg)]">
              <SmartImage
                src="/images/student-desk.webp"
                alt="Student studying at home"
                width="400"
                height="300"
                className="aspect-[4/3] w-full"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="✨ Our Mission"
            title="Accessible Quality"
            accent="Education"
            align="left"
          />
          <Reveal delay={0.1}>
            <blockquote className="mt-6 border-l-2 border-[var(--primary)] pl-5 font-serif italic text-2xl sm:text-3xl leading-relaxed text-[var(--heading)]">
              &ldquo;{siteContent.brand.mission}&rdquo;
            </blockquote>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-base text-[var(--text)]">
              {siteContent.brand.description}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
