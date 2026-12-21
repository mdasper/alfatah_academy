import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "../hooks/useLenis";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { easings, useReducedMotion } from "../lib/motion";
import { siteContent } from "../data/content";

const ROUTE_TITLES = {
  "/": siteContent.pages.home.title,
  "/about": siteContent.pages.about.title,
  "/courses": siteContent.pages.courses.title,
  "/faculty": siteContent.pages.faculty.title,
  "/reviews": "Reviews",
  "/contact": siteContent.pages.contact.title,
  "/privacy": "Privacy Policy",
};

export default function PageTransition({ children }) {
  const location = useLocation();
  const { lenis, setIsTransitioning } = useLenis();
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 767px)");

  const pageTitle = ROUTE_TITLES[location.pathname] || siteContent.brand.shortName;
  const curtainDur = isMobile ? 0.35 : 0.45;
  const holdDelay = isMobile ? 0.22 : 0.3;

  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    const timer = setTimeout(() => ScrollTrigger.refresh(), 80);
    return () => clearTimeout(timer);
  }, [location.pathname, lenis]);

  if (prefersReducedMotion) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => {
        if (lenis) lenis.scrollTo(0, { immediate: true });
        else window.scrollTo(0, 0);
        ScrollTrigger.refresh();
      }}
    >
      <motion.div
        key={location.pathname}
        onAnimationStart={() => setIsTransitioning(true)}
        onAnimationComplete={() => setIsTransitioning(false)}
      >
        {/* Gold-gradient curved-top curtain (<1.1s desktop, ~0.7s mobile) */}
        <motion.div
          className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center bg-gold-gradient"
          initial={{ y: "0%" }}
          animate={{
            y: "-105%",
            transition: { duration: curtainDur, delay: holdDelay, ease: easings.smooth },
          }}
          exit={{
            y: "0%",
            transition: { duration: curtainDur, ease: easings.smooth },
          }}
        >
          <svg
            className="absolute -top-12 left-0 w-full h-12 text-[#EDBB63]"
            viewBox="0 0 1440 60"
            preserveAspectRatio="none"
            fill="currentColor"
          >
            <path d="M0,60 C360,0 1080,0 1440,60 L1440,60 L0,60 Z" />
          </svg>

          <div className="overflow-hidden px-6 text-center">
            <motion.span
              className="block font-serif text-4xl md:text-6xl font-semibold text-white tracking-[-0.02em]"
              initial={{ y: "0%", opacity: 1 }}
              animate={{
                y: "-100%",
                opacity: 0,
                transition: { duration: 0.25, delay: holdDelay - 0.08, ease: easings.smooth },
              }}
              exit={{
                y: "0%",
                opacity: 1,
                transition: { duration: 0.25, delay: 0.08, ease: easings.smooth },
              }}
            >
              {pageTitle}
            </motion.span>
          </div>
        </motion.div>

        {/* Page content: old scales down 0.98 + fades, new enters with fadeUp */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.45, delay: holdDelay + 0.12, ease: easings.premium },
          }}
          exit={{
            opacity: 0,
            scale: 0.98,
            transition: { duration: 0.25, ease: easings.premium },
          }}
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
