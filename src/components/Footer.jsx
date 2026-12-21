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
    case "whatsapp":
      return (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16.002 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.4L3.2 28.8l6.56-1.72a12.74 12.74 0 0 0 6.24 1.62h.005c7.058 0 12.797-5.74 12.797-12.8 0-3.42-1.332-6.634-3.75-9.052A12.72 12.72 0 0 0 16.002 3.2Zm7.46 18.17c-.315.887-1.836 1.696-2.538 1.8-.65.097-1.473.138-2.378-.15-.55-.174-1.255-.406-2.16-.796-3.8-1.64-6.28-5.47-6.47-5.724-.19-.254-1.545-2.055-1.545-3.92 0-1.865.977-2.78 1.324-3.16.347-.38.758-.475 1.01-.475.252 0 .505.002.726.013.233.012.545-.088.853.652.315.76 1.073 2.62 1.168 2.81.095.19.158.412.032.665-.126.254-.19.412-.38.634-.19.222-.4.496-.57.665-.19.19-.388.396-.166.776.22.38.983 1.622 2.11 2.627 1.45 1.292 2.67 1.693 3.05 1.883.38.19.6.158.82-.095.22-.254.947-1.106 1.2-1.486.253-.38.505-.317.853-.19.347.127 2.21 1.043 2.59 1.233.38.19.632.285.726.444.095.158.095.918-.22 1.805Z" />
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
      <div className="relative z-10 mx-auto max-w-[1680px] px-[clamp(16px,4vw,64px)] pt-16 pb-24 lg:pb-10">
        <div className="grid grid-cols-1 gap-10 text-center md:grid-cols-2 md:text-left lg:grid-cols-12">
          {/* Column 1: Brand (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-center md:items-start">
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
              {siteContent.socials.map((social) => {
                const brandBg =
                  social.icon === "instagram"
                    ? "bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white border-transparent shadow-[0_6px_18px_rgba(220,39,67,0.32)]"
                    : social.icon === "facebook"
                    ? "bg-[#1877F2] text-white border-transparent shadow-[0_6px_18px_rgba(24,119,242,0.32)]"
                    : social.icon === "whatsapp"
                    ? "bg-[#25D366] text-white border-transparent shadow-[0_6px_18px_rgba(37,211,102,0.32)]"
                    : "border-[var(--dark-border)] bg-[var(--dark-card)] text-[var(--on-dark)]";
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-300 hover:scale-110 ${brandBg}`}
                  >
                    <SocialIcon name={social.icon} />
                  </a>
                );
              })}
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
                <li className="flex items-center justify-center gap-2.5 md:justify-start">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                  <a
                    href={`tel:${siteContent.contact.phone}`}
                    className="transition-colors hover:text-[var(--primary-light)]"
                  >
                    {siteContent.contact.phone}
                  </a>
                </li>
              )}
              {siteContent.contact.email && (
                <li className="flex items-center justify-center gap-2.5 md:justify-start">
                  <Mail className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                  <a
                    href={`mailto:${siteContent.contact.email}`}
                    className="transition-colors hover:text-[var(--primary-light)]"
                  >
                    {siteContent.contact.email}
                  </a>
                </li>
              )}
              <li className="flex items-center justify-center gap-2.5 md:justify-start">
                <Globe className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                <span>{siteContent.contact.modeLabel}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Sign-off & Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--dark-border)] pt-6 text-center text-xs text-[var(--on-dark-muted)] lg:flex-row lg:text-left">
          <div>
            <p>{siteContent.brand.copyright}</p>
            <p className="mt-1 text-[11px] text-[var(--on-dark-muted)]/80">
              Registered Private Limited Company &bull; CIN: U85500TN2026PTC198249
            </p>
          </div>
          <p className="font-serif italic text-sm text-[var(--primary-light)] text-center">
            {siteContent.brand.signOff}
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="underline underline-offset-4 hover:text-[var(--primary-light)]">
              Privacy Policy
            </Link>
            <CreditBadge />
          </div>
        </div>
      </div>
    </footer>
  );
}
