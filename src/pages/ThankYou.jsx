import { Link, useLocation } from "react-router-dom";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { siteContent } from "../data/content";
import Button from "../components/Button";

export default function ThankYou() {
  const location = useLocation();
  const waUrl = location.state?.waUrl || siteContent.contact.whatsappUrl;

  return (
    <main id="main-content" className="flex min-h-[75dvh] w-full items-center justify-center bg-[var(--bg)] px-[clamp(16px,4vw,64px)] py-28">
      <div className="mx-auto max-w-xl rounded-[28px] border border-[rgba(217,150,43,0.25)] bg-[var(--surface)] p-8 text-center shadow-[var(--shadow-lg)] sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-gradient text-white shadow-[var(--shadow-glow)]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h1 className="mt-6 font-serif text-3xl font-semibold text-[var(--heading)] sm:text-4xl">
          Enquiry Ready
        </h1>
        <p className="mt-3 text-base text-[var(--text)]">
          Press Send in WhatsApp to complete your enquiry.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button href={waUrl} variant="primary" data-cta="thank-you-whatsapp">
            <MessageCircle className="h-4 w-4" /> Open WhatsApp
          </Button>
          <Link
            to="/"
            className="text-sm font-semibold text-[var(--primary-dark)] underline underline-offset-4"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
