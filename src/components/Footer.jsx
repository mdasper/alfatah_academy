import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUp, Clock, GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { siteContent } from "../data/content";
import { useLenis } from "../hooks/useLenis";
import Button from "./Button";
import Reveal from "./Reveal";

function CreditBadge() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a
      href="https://11-11-digital-solution.vercel.app/"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 group"
    >
      <span className="text-[11px] uppercase tracking-wider text-white/60">
        Crafted by
      </span>
      {!imgFailed && (
        <img
          src="https://11-11-digital-solution.vercel.app/logo-credit.png"
          alt="11 11 Digital Solutions"
          onError={() => setImgFailed(true)}
          className="h-5 w-auto object-contain group-hover:scale-105 transition-transform"
        />
      )}
      <span className="text-xs font-semibold text-white group-hover:text-[#C8D9E6] transition-colors">
        11 11 Digital Solutions
      </span>
    </a>
  );
}

const PER_PAGE_CTA = {
  "/": {
    eyebrow: "🎓 Begin Your Journey",
    heading: "Book Your Free Demo",
    subtext: "Experience our small-batch teaching first-hand with zero obligation.",
    buttonLabel: "Book Free Demo",
    buttonPath: "/contact",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80",
  },
  "/about": {
    eyebrow: "🏛️ Experience Alfatah",
    heading: "Visit Our Campus",
    subtext: "Tour our sunlit classrooms, meet our Principal, and see how we mentor.",
    buttonLabel: "Schedule a Visit",
    buttonPath: "/contact",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80",
  },
  "/courses": {
    eyebrow: "📚 Tailored Tracks",
    heading: "Find the Right Course",
    subtext: "Not sure which batch fits your child? Our counselors will guide you.",
    buttonLabel: "Get Course Guidance",
    buttonPath: "/contact",
    image:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80",
  },
  "/faculty": {
    eyebrow: "👩‍🏫 20+ Mentors",
    heading: "Meet Your Teacher",
    subtext: "Book a 1-on-1 demo session with any of our subject specialists.",
    buttonLabel: "Book a Demo",
    buttonPath: "/contact",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80",
  },
  "/contact": {
    eyebrow: "💬 Instant Support",
    heading: "Chat on WhatsApp",
    subtext: "Prefer a quick message? Reach our admissions desk directly on WhatsApp.",
    buttonLabel: "Message on WhatsApp",
    href: siteContent.contact.whatsappUrl,
    image:
      "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=600&q=80",
  },
};

function SocialIcon({ name }) {
  const props = {
    className: "h-4 w-4",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };
  switch (name) {
    case "instagram":
      return (
        <svg {...props}>
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...props}>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...props}>
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3v6Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...props}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Footer() {
  const location = useLocation();
  const { lenis } = useLenis();
  const cta = PER_PAGE_CTA[location.pathname] || PER_PAGE_CTA["/"];

  const scrollToTop = () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="relative w-full overflow-hidden border-t border-[var(--dark-border)] text-[var(--on-dark)]"
      style={{
        background: "linear-gradient(180deg, #1F1812 0%, #17110C 100%)",
      }}
    >
      {/* Faint dotted pattern & gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(#D9962B 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(217,150,43,0.16)_0%,transparent_70%)] blur-3xl"
      />

      {/* Per-Page Unique CTA Band */}
      <div className="relative z-10 mx-auto max-w-[1680px] px-[clamp(16px,4vw,64px)] pt-16">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-8 shadow-[var(--shadow-lg)] sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
                {cta.eyebrow}
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[var(--on-dark)]">
                {cta.heading}
              </h2>
              <p className="mt-3 max-w-xl text-sm sm:text-base text-[var(--on-dark-muted)]">
                {cta.subtext}
              </p>
              <div className="mt-6">
                {cta.href ? (
                  <Button href={cta.href} variant="primary">
                    {cta.buttonLabel}
                  </Button>
                ) : (
                  <Button to={cta.buttonPath} variant="primary">
                    {cta.buttonLabel}
                  </Button>
                )}
              </div>
            </div>

            <div className="lg:col-span-4 hidden sm:block">
              <img
                src={cta.image}
                alt={cta.heading}
                loading="lazy"
                width="480"
                height="320"
                className="aspect-[16/10] w-full rounded-[16px] border border-[var(--dark-border)] object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>

      {/* Main 12-Column Dark Footer */}
      <div className="relative z-10 mx-auto max-w-[1680px] px-[clamp(16px,4vw,64px)] pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand (4 cols) */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/images/alfatah-logo.jpg"
                alt="Alfatah Academy Logo"
                width="44"
                height="44"
                className="h-11 w-11 rounded-xl border border-[var(--dark-border)] object-cover"
              />
              <span className="font-serif text-xl font-semibold text-[var(--on-dark)]">
                {siteContent.brand.name}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[var(--on-dark-muted)]">
              {siteContent.brand.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {siteContent.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--dark-border)] bg-[var(--dark-card)] text-[var(--on-dark)] transition-all duration-300 hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-white"
                >
                  <SocialIcon name={social.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-semibold text-[var(--on-dark)]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteContent.navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-[var(--on-dark-muted)] transition-colors hover:text-[var(--primary-light)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[var(--on-dark)]">
              Programs
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteContent.footerColumns.courses.map((course) => (
                <li key={course.label}>
                  <Link
                    to={course.path}
                    className="text-sm text-[var(--on-dark-muted)] transition-colors hover:text-[var(--primary-light)]"
                  >
                    {course.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[var(--on-dark)]">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--on-dark-muted)]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" />
                <span>{siteContent.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                <span>{siteContent.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                <span>{siteContent.contact.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                <span>{siteContent.contact.timings}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright + Back to Top + CreditBadge */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--dark-border)] pt-6 text-xs text-[var(--on-dark-muted)] lg:flex-row">
          <p>{siteContent.brand.copyright}</p>
          <div className="flex items-center gap-4">
            <span className="tracking-widest uppercase">{siteContent.brand.tagline}</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-gradient text-white shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
          <CreditBadge />
        </div>
      </div>
    </footer>
  );
}
