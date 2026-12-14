import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { siteContent } from "../data/content";
import { useLenis } from "../hooks/useLenis";
import { LUXURY_EASE } from "../animations/easings";
import Button from "./Button";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { lenis, isTransitioning, mobileMenuOpen, setMobileMenuOpen } = useLenis();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const mobileOpen = mobileMenuOpen;
  const setMobileOpen = setMobileMenuOpen;

  // Scroll direction & threshold detection
  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);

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

  // Lock Lenis scroll when mobile menu is open
  useEffect(() => {
    if (!lenis) return;
    if (mobileOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [mobileOpen, lenis]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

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

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className={`w-full border-b border-[rgba(217,150,43,0.18)] bg-[rgba(251,246,238,0.88)] backdrop-blur-[14px] transition-all duration-300 ${
            scrolled ? "shadow-[var(--shadow-md)]" : "shadow-[var(--shadow-sm)]"
          }`}
        >
          <div
            className={`mx-auto flex w-full max-w-[1680px] items-center justify-between px-[clamp(16px,4vw,48px)] transition-all duration-300 ${
              scrolled ? "py-2.5" : "py-3.5"
            }`}
          >
          {/* Left: Larger HD Client Logo + Bold Brand Name */}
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
            <span className="font-serif text-xl md:text-2xl font-bold tracking-[-0.02em] text-[var(--heading)]">
              <span className="text-[var(--primary)]">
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
                    data-cursor="hover"
                    className={`group relative block py-1 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-[var(--primary-dark)]"
                        : "text-[var(--heading)] hover:text-[var(--primary)]"
                    }`}
                  >
                    {/* Text-roll hover effect */}
                    <span className="relative block overflow-hidden leading-tight">
                      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
                        {link.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 block translate-y-full text-[var(--primary)] transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0"
                      >
                        {link.label}
                      </span>
                    </span>

                    {/* Active gold underline */}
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

          {/* Right: CTA + Mobile Hamburger */}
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
              data-cursor="hover"
              className="relative z-[60] flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-[rgba(217,150,43,0.25)] bg-[var(--bg)] lg:hidden"
            >
              <span
                className={`h-[1.5px] w-5 rounded-full bg-[var(--heading)] transition-all duration-300 ${
                  mobileOpen ? "translate-y-[4.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[1.5px] w-5 rounded-full bg-[var(--heading)] transition-all duration-300 ${
                  mobileOpen ? "-translate-y-[4.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
          </div>
          </div>
        </nav>
      </header>

      {/* Full-screen Mobile Menu with Circular Clip-Path */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{
              clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)",
              transition: { duration: 0.7, ease: LUXURY_EASE },
            }}
            exit={{
              clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)",
              transition: { duration: 0.55, ease: LUXURY_EASE },
            }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[var(--bg)] px-6 pt-28 pb-10 lg:hidden"
          >
            {/* Subtle ambient gold glow */}
            <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(217,150,43,0.18)_0%,transparent_70%)] blur-3xl" />

            {/* Staggered Playfair Links */}
            <ul className="relative z-10 flex flex-col gap-4">
              {siteContent.navLinks.map((link, idx) => {
                const isActive = location.pathname === link.path;
                return (
                  <li key={link.path} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{
                        y: "0%",
                        opacity: 1,
                        transition: {
                          duration: 0.6,
                          delay: 0.15 + idx * 0.06,
                          ease: LUXURY_EASE,
                        },
                      }}
                    >
                      <Link
                        to={link.path}
                        onClick={(e) => handleNavClick(e, link.path)}
                        className={`font-serif text-4xl sm:text-5xl font-semibold tracking-[-0.02em] transition-colors ${
                          isActive
                            ? "text-[var(--primary)] italic"
                            : "text-[var(--heading)] hover:text-[var(--primary)]"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  </li>
                );
              })}
            </ul>

            {/* Bottom Contact Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, delay: 0.45, ease: LUXURY_EASE },
              }}
              className="relative z-10 border-t border-[rgba(217,150,43,0.2)] pt-6"
            >
              <div className="flex flex-col gap-2.5 text-sm text-[var(--text)]">
                <span className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[var(--primary)]" />
                  {siteContent.contact.phone}
                </span>
                <span className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[var(--primary)]" />
                  {siteContent.contact.email}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[var(--primary)]" />
                  {siteContent.contact.address}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
