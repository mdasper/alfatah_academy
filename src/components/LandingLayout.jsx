import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { siteContent } from "../data/content";
import Button from "./Button";
import MobileActionBar from "./MobileActionBar";
import WhatsAppButton from "./WhatsAppButton";

export default function LandingLayout({ children }) {
  const [imgFailed, setImgFailed] = useState(false);

  const scrollToForm = () => {
    document.getElementById("lp-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Minimal Distraction-Free Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--dark-border)] bg-[#1F1812]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-2.5">
            <img
              src={siteContent.brand.logo}
              alt={`${siteContent.brand.name} Logo`}
              width="40"
              height="40"
              className="h-10 w-10 rounded-xl border border-[rgba(217,150,43,0.45)] object-cover"
            />
            <span className="font-serif text-xl font-bold text-white">
              <span className="text-[var(--primary-light)]">A</span>lfath
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`tel:${siteContent.contact.phone}`}
              aria-label="Call Alfath"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white hover:text-[var(--heading)]"
            >
              <Phone className="h-4 w-4" />
            </a>
            <Button onClick={scrollToForm} variant="primary" className="!px-4 !py-2 !text-xs">
              Enquire Now
            </Button>
          </div>
        </div>
      </header>

      {children}

      {/* Minimal Footer */}
      <footer className="border-t border-[var(--dark-border)] bg-[#17110C] px-4 py-10 text-center text-xs text-[var(--on-dark-muted)] sm:px-8">
        <div className="mx-auto flex max-w-[1680px] flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <img
              src={siteContent.brand.logo}
              alt={siteContent.brand.name}
              width="32"
              height="32"
              className="h-8 w-8 rounded-lg object-cover"
            />
            <span>{siteContent.brand.copyright}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href={`tel:${siteContent.contact.phone}`} className="hover:text-[var(--primary-light)]">
              {siteContent.contact.phone}
            </a>
            <Link to="/privacy" className="underline hover:text-[var(--primary-light)]">
              Privacy Policy
            </Link>
            <Link to="/" className="underline hover:text-[var(--primary-light)]">
              Visit full website
            </Link>
            <a
              href="https://11-11-digital-solution.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10"
            >
              <span className="text-[10px] uppercase text-white/60">Crafted by</span>
              {!imgFailed && (
                <img
                  src="https://11-11-digital-solution.vercel.app/logo-credit.png"
                  alt="11 11 Digital Solutions"
                  onError={() => setImgFailed(true)}
                  className="h-4 w-auto"
                />
              )}
              <span className="text-[11px] font-semibold text-white">11 11 Digital Solutions</span>
            </a>
          </div>
        </div>
      </footer>

      <WhatsAppButton />
      <MobileActionBar />
    </div>
  );
}
