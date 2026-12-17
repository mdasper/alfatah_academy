import { useMediaQuery } from "../hooks/useMediaQuery";

export const easings = {
  premium: [0.22, 1, 0.36, 1],
  smooth: [0.65, 0, 0.35, 1],
  snappy: [0.16, 1, 0.3, 1],
};

export const durations = {
  fast: 0.3,
  base: 0.6,
  slow: 1.1,
  hero: 1.6,
};

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: durations.base, delay, ease: easings.premium },
  }),
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: durations.base, delay, ease: easings.premium },
  }),
};

export const maskReveal = {
  hidden: { y: "105%", opacity: 0 },
  visible: (delay = 0) => ({
    y: "0%",
    opacity: 1,
    transition: { duration: durations.base, delay, ease: easings.premium },
  }),
};

export const staggerParent = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: durations.base, delay, ease: easings.premium },
  }),
};

export function useReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
