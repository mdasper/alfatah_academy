import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMediaQuery } from "./useMediaQuery";
import { useIsTouch } from "./useIsTouch";

gsap.registerPlugin(ScrollTrigger);

const LenisContext = createContext({
  lenis: null,
  introComplete: false,
  setIntroComplete: () => {},
  isTransitioning: false,
  setIsTransitioning: () => {},
  mobileMenuOpen: false,
  setMobileMenuOpen: () => {},
});

export function LenisProvider({ children }) {
  const lenisRef = useRef(null);
  const [lenisInstance, setLenisInstance] = useState(null);
  const [introComplete, setIntroComplete] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isTouch = useIsTouch();

  useEffect(() => {
    if (prefersReducedMotion || isTouch) {
      setLenisInstance(null);
      return;
    }

    const lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 0.9,
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, [prefersReducedMotion, isTouch]);

  return (
    <LenisContext.Provider
      value={{
        lenis: lenisInstance,
        introComplete,
        setIntroComplete,
        isTransitioning,
        setIsTransitioning,
        mobileMenuOpen,
        setMobileMenuOpen,
      }}
    >
      {children}
    </LenisContext.Provider>
  );
}

export function useLenis() {
  return useContext(LenisContext);
}
