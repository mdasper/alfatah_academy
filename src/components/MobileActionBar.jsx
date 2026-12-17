import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, MessageCircle, Phone } from "lucide-react";
import { siteContent } from "../data/content";
import { useLenis } from "../hooks/useLenis";

export default function MobileActionBar() {
  const { mobileMenuOpen } = useLenis();
  const [ready, setReady] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y - lastY > 18 && y > 160) setHidden(true);
      else if (lastY - y > 10) setHidden(false);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (mobileMenuOpen) return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[rgba(217,150,43,0.25)] bg-[rgba(251,246,238,0.94)] px-3 py-2 backdrop-blur-md transition-transform duration-300 lg:hidden ${
        !ready || hidden ? "translate-y-full" : "translate-y-0"
      }`}
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={`tel:${siteContent.contact.phone}`}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[rgba(217,150,43,0.3)] bg-[var(--surface)] text-xs font-semibold text-[var(--heading)]"
        >
          <Phone className="h-3.5 w-3.5 text-[var(--primary-dark)]" />
          Call
        </a>

        <a
          href={siteContent.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-emerald-600/30 bg-emerald-50 text-xs font-semibold text-emerald-900"
        >
          <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
          WhatsApp
        </a>

        <Link
          to="/contact"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-gold-gradient text-xs font-semibold text-white shadow-[var(--shadow-sm)]"
        >
          <Calendar className="h-3.5 w-3.5" />
          Enquire Now
        </Link>
      </div>
    </div>
  );
}
