import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUp, Globe, Mail, Phone } from "lucide-react";
import { siteContent } from "../data/content";
import { useLenis } from "../hooks/useLenis";
import Button from "./Button";
import Reveal from "./Reveal";
import SplitText from "./SplitText";

const PER_PAGE_CTA = {
  "/": {
    eyebrow: "🎓 Online Tutoring | Grade 4 to 12",
    heading: `Start learning with ${siteContent.brand.shortName}`,
    subtext:
      "Structured online programmes for Grade 4 to Grade 12, plus specialised language and skill-development courses.",
    buttonLabel: "Enquire Now",
    buttonPath: "/contact",
    image: "/images/online-laptop.webp",
  },
  "/about": {
    eyebrow: "✨ Accessible Quality Education",
    heading: "Explore Our Programmes",
    subtext:
      "Discover structured online learning across CBSE, Tamil Nadu State Board, ICSE, and IGCSE.",
    buttonLabel: "Explore Courses",
    buttonPath: "/courses",
    image: "/images/teacher-students.webp",
  },
  "/courses": {
    eyebrow: "📚 Personalised Support",
    heading: "Find the Right Course",
    subtext:
      "Not sure which programme fits best? Share your grade and board and we will guide you.",
    buttonLabel: "Enquire Now",
    buttonPath: "/contact",
    image: "/images/english-books.webp",
  },
  "/faculty": {
    eyebrow: "👩‍🏫 Experienced Faculty",
    heading: "Connect With Our Team",
    subtext: "Have questions about our subject departments or online batches?",
    buttonLabel: "Enquire Now",
    buttonPath: "/contact",
    image: "/images/group-study.webp",
  },
  "/contact": {
    eyebrow: "💬 Direct Support",
    heading: "Chat on WhatsApp",
    subtext: "Prefer a quick message? Reach our admissions team directly on WhatsApp.",
    buttonLabel: "Message on WhatsApp",
    href: siteContent.contact.whatsappUrl,
    image: "/images/online-laptop.webp",
  },
};

function CreditBadge() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a
      href="https://11-11-digital-solution.vercel.app/"
      target="_blank"
      rel="noopener noreferrer"
      className="btn-shine inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 group"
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
  const [scrollPct, setScrollPct] = useState(0);
  const cta = PER_PAGE_CTA[location.pathname] || PER_PAGE_CTA["/"];

  useEffect(() => {
    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docH > 0 ? Math.min(1, window.scrollY / docH) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      {/* Per-Page Unique CTA Band */}
      <div className="relative z-10 mx-auto max-w-[1680px] px-[clamp(16px,4vw,64px)] pt-16">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-8 shadow-[var(--shadow-lg)] sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
                {cta.eyebrow}
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[var(--on-dark)]">
                <SplitText text={cta.heading} mode="words" stagger={0.05} />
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
                src={siteContent.brand.logo}
                alt={`${siteContent.brand.name} Logo`}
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

          {/* Column 3: Programmes (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[var(--on-dark)]">
              Programmes
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteContent.footerColumns.programmes.map((prog) => (
                <li key={prog.label}>
                  <Link
                    to={prog.path}
                    className="text-sm text-[var(--on-dark-muted)] transition-colors hover:text-[var(--primary-light)]"
                  >
                    {prog.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Boards & Contact (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[var(--on-dark)]">
              Boards &amp; Contact
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[var(--on-dark-muted)]">
              {siteContent.footerColumns.boards.map((b) => (
                <li key={b.label}>
                  <Link
                    to={b.path}
                    className="transition-colors hover:text-[var(--primary-light)]"
                  >
                    {b.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-5 space-y-2.5 border-t border-[var(--dark-border)] pt-4 text-sm text-[var(--on-dark-muted)]">
              {siteContent.contact.phone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                  <span>{siteContent.contact.phone}</span>
                </li>
              )}
              {siteContent.contact.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                  <span>{siteContent.contact.email}</span>
                </li>
              )}
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                <span>{siteContent.contact.modeLabel}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Sign-off & Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--dark-border)] pt-6 text-xs text-[var(--on-dark-muted)] lg:flex-row">
          <p>{siteContent.brand.copyright}</p>
          <p className="font-serif italic text-sm text-[var(--primary-light)] text-center">
            {siteContent.brand.signOff}
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[var(--dark-card)] text-white shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5"
            >
              <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
                <circle cx="22" cy="22" r="20" fill="none" stroke="rgba(217,150,43,0.22)" strokeWidth="2" />
                <circle
                  cx="22"
                  cy="22"
                  r="20"
                  fill="none"
                  stroke="#D9962B"
                  strokeWidth="2"
                  strokeDasharray={125.6}
                  strokeDashoffset={125.6 * (1 - scrollPct)}
                  strokeLinecap="round"
                />
              </svg>
              <ArrowUp className="relative z-10 h-4 w-4 text-[var(--primary-light)]" />
            </button>
            <CreditBadge />
          </div>
        </div>
      </div>
    </footer>
  );
}
