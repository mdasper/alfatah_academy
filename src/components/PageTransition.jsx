import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LUXURY_EASE } from "../animations/easings";
import { useLenis } from "../hooks/useLenis";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { siteContent } from "../data/content";

const ROUTE_TITLES = {
  "/": siteContent.pages.home.title,
  "/about": siteContent.pages.about.title,
  "/courses": siteContent.pages.courses.title,
  "/faculty": siteContent.pages.faculty.title,
  "/contact": siteContent.pages.contact.title,
};

export default function PageTransition({ children }) {
  const location = useLocation();
  const { lenis, setIsTransitioning } = useLenis();
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const pageTitle = ROUTE_TITLES[location.pathname] || "Alfatah Academy";

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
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
          transition={{ duration: 0.25 }}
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
        {/* Gold-gradient curtain with curved SVG top edge */}
        <motion.div
          className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center bg-gold-gradient"
          initial={{ y: "0%" }}
          animate={{
            y: "-105%",
            transition: { duration: 0.65, delay: 0.38, ease: LUXURY_EASE },
          }}
          exit={{
            y: "0%",
            transition: { duration: 0.6, ease: LUXURY_EASE },
          }}
        >
          {/* Curved SVG top edge */}
          <svg
            className="absolute -top-12 left-0 w-full h-12 text-[#EDBB63]"
            viewBox="0 0 1440 60"
            preserveAspectRatio="none"
            fill="currentColor"
          >
            <path d="M0,60 C360,0 1080,0 1440,60 L1440,60 L0,60 Z" />
          </svg>

          {/* Page title mask reveal */}
          <div className="overflow-hidden px-6 text-center">
            <motion.span
              className="block font-serif text-4xl md:text-6xl font-semibold text-white tracking-[-0.02em]"
              initial={{ y: "0%", opacity: 1 }}
              animate={{
                y: "-100%",
                opacity: 0,
                transition: { duration: 0.35, delay: 0.25, ease: LUXURY_EASE },
              }}
              exit={{
                y: "0%",
                opacity: 1,
                transition: { duration: 0.4, delay: 0.15, ease: LUXURY_EASE },
              }}
            >
              {pageTitle}
            </motion.span>
          </div>
        </motion.div>

        {/* Page content entrance */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          exit={{
            opacity: 0,
            transition: { duration: 0.25 },
          }}
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
