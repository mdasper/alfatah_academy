import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { siteContent } from "../data/content";
import { useLenis } from "../hooks/useLenis";
import { easings } from "../lib/motion";
import Button from "./Button";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { lenis, isTransitioning, mobileMenuOpen, setMobileMenuOpen } = useLenis();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const mobileOpen = mobileMenuOpen;
  const setMobileOpen = setMobileMenuOpen;

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 60);

      if (mobileOpen) {
        setHidden(false);
        return;
      }

      if (currentY > lastY && currentY > 120) {
        setHidden(true);
      } else if (currentY < lastY) {
        setHidden(false);
      }
      lastY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen]);

  useEffect(() => {
    if (!lenis) return;
    if (mobileOpen) lenis.stop();
    else lenis.start();
  }, [mobileOpen, lenis]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, setMobileOpen]);

  const handleNavClick = (e, path) => {
    if (isTransitioning || location.pathname === path) {
      e.preventDefault();
      setMobileOpen(false);
      return;
    }
    e.preventDefault();
    setMobileOpen(false);
    navigate(path);
  };

  const activeIndex = siteContent.navLinks.findIndex((l) => l.path === location.pathname);
  const activeLabel = siteContent.navLinks[activeIndex]?.label || "Menu";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className={`w-full transition-all duration-500 ${
            scrolled
              ? "border-b border-[var(--dark-border)] bg-[#1F1812]/88 backdrop-blur-md shadow-[var(--shadow-lg)]"
              : "border-b border-transparent bg-transparent"
          }`}
        >
          <div
            className={`mx-auto flex w-full max-w-[1680px] items-center justify-between px-[clamp(16px,4vw,48px)] transition-all duration-300 ${
              scrolled ? "py-2.5" : "py-4"
            }`}
          >
            {/* Left: Client Logo + Brand Name */}
            <Link
              to="/"
              onClick={(e) => handleNavClick(e, "/")}
              className="flex items-center gap-3 group shrink-0"
            >
              <img
                src={siteContent.brand.logo}
                alt={`${siteContent.brand.name} Logo`}
                width="56"
                height="56"
                className="h-12 w-12 md:h-14 md:w-14 rounded-xl border border-[rgba(217,150,43,0.45)] object-cover shadow-[var(--shadow-sm)] transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-serif text-xl md:text-2xl font-bold tracking-[-0.02em] text-white">
                <span className="text-[var(--primary-light)]">
                  {siteContent.brand.shortName.charAt(0)}
                </span>
                {siteContent.brand.shortName.slice(1)}
              </span>
            </Link>

            {/* Right: Desktop Links + CTA + Mobile Hamburger */}
            <div className="flex items-center gap-8">
              <ul className="hidden lg:flex items-center gap-7">
                {siteContent.navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <li key={link.path} className="relative">
                      <Link
                        to={link.path}
                        onClick={(e) => handleNavClick(e, link.path)}
                        className={`group relative block py-1 text-sm font-medium transition-colors duration-200 ${
                          isActive
                            ? "text-[var(--primary-light)]"
                            : "text-white/90 hover:text-[var(--primary-light)]"
                        }`}
                      >
                        <span className="relative block overflow-hidden leading-tight">
                          <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                            {link.label}
                          </span>
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 block translate-y-full text-[var(--primary-light)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                          >
                            {link.label}
                          </span>
                        </span>

                        {isActive && (
                          <motion.span
                            layoutId="nav-active-underline"
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-gold-gradient"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center gap-3">
                <div className="hidden lg:block">
                  <Button
                    to={siteContent.navCta.path}
                    onClick={(e) => handleNavClick(e, siteContent.navCta.path)}
                    className="!px-5 !py-2.5 !text-xs"
                  >
                    {siteContent.navCta.label}
                  </Button>
                </div>

                {/* Mobile Hamburger Button */}
                <button
                  type="button"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  aria-label={mobileOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileOpen}
                  className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-[rgba(217,150,43,0.35)] bg-[#1F1812]/80 backdrop-blur-md lg:hidden"
                >
                  <span
                    className={`h-[1.5px] w-5 rounded-full bg-white transition-all duration-300 ${
                      mobileOpen ? "translate-y-[4.5px] rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`h-[1.5px] w-5 rounded-full bg-white transition-all duration-300 ${
                      mobileOpen ? "-translate-y-[4.5px] -rotate-45" : ""
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Full-screen Mobile Menu with Circular Clip-Path & Watermark */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{
              clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)",
              transition: { duration: 0.7, ease: easings.smooth },
            }}
            exit={{
              clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)",
              transition: { duration: 0.55, ease: easings.smooth },
            }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#1F1812] px-6 pt-28 pb-10 text-white lg:hidden"
          >
            {/* Big faint gold page-number / label watermark behind links */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-serif text-[22vw] font-bold leading-none text-transparent opacity-[0.08] select-none"
              style={{ WebkitTextStroke: "1.5px #D9962B" }}
            >
              0{activeIndex >= 0 ? activeIndex + 1 : 1} {activeLabel}
            </div>

            <ul className="relative z-10 flex flex-col gap-4">
              {siteContent.navLinks.map((link, idx) => {
                const isActive = location.pathname === link.path;
                return (
                  <li key={link.path} className="overflow-hidden">
                    <motion.div
                      initial={{ y: 28, opacity: 0 }}
                      animate={{
                        y: 0,
                        opacity: 1,
                        transition: {
                          duration: 0.55,
                          delay: 0.12 + idx * 0.08,
                          ease: easings.premium,
                        },
                      }}
                    >
                      <Link
                        to={link.path}
                        onClick={(e) => handleNavClick(e, link.path)}
                        className={`font-serif text-4xl sm:text-5xl font-semibold tracking-[-0.02em] transition-colors ${
                          isActive
                            ? "text-[var(--primary-light)] italic"
                            : "text-white hover:text-[var(--primary-light)]"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  </li>
                );
              })}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, delay: 0.45, ease: easings.premium },
              }}
              className="relative z-10 border-t border-[var(--dark-border)] pt-6 space-y-5"
            >
              <Button
                to={siteContent.navCta.path}
                onClick={(e) => handleNavClick(e, siteContent.navCta.path)}
                variant="primary"
                className="w-full"
              >
                {siteContent.navCta.label}
              </Button>
              <div className="flex flex-col gap-2.5 text-sm text-[var(--on-dark-muted)]">
                {siteContent.contact.phone && (
                  <a
                    href={`tel:${siteContent.contact.phone}`}
                    className="flex items-center gap-2 transition-colors hover:text-[var(--primary-light)]"
                  >
                    <Phone className="h-4 w-4 text-[var(--primary)]" />
                    {siteContent.contact.phone}
                  </a>
                )}
                {siteContent.contact.email && (
                  <a
                    href={`mailto:${siteContent.contact.email}`}
                    className="flex items-center gap-2 transition-colors hover:text-[var(--primary-light)]"
                  >
                    <Mail className="h-4 w-4 text-[var(--primary)]" />
                    {siteContent.contact.email}
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
