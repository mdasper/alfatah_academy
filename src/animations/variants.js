import { LUXURY_EASE, REVEAL_EASE } from "./easings";

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay,
      ease: REVEAL_EASE,
    },
  }),
};

export const staggerContainerVariant = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const maskSlideUpVariant = {
  hidden: { y: "110%", opacity: 0 },
  visible: (delay = 0) => ({
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.8,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};
