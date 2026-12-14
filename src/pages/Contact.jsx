import { siteContent } from "../data/content";
import PageHero from "../components/PageHero";
import ContactFormSection from "../sections/contact/ContactFormSection";
import ResponsePromiseDark from "../sections/contact/ResponsePromiseDark";

export default function Contact() {
  const hero = siteContent.pages.contact.hero;

  return (
    <main id="main-content" className="relative w-full">
      <PageHero {...hero} />
      <ContactFormSection />
      <ResponsePromiseDark />
      <section className="w-full bg-[var(--bg-soft)] py-14 px-[clamp(16px,4vw,64px)] text-center">
        <p className="font-serif italic text-xl text-[var(--heading)]">
          {siteContent.brand.signOff}
        </p>
      </section>
    </main>
  );
}
