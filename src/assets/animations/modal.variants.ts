import type { Variants } from "framer-motion";

export const overlayVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.18,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.12,
      ease: "easeIn",
    },
  },
};

export const modalVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.92,
    y: 16,
  },
  visible: {
    opacity: 1,
    scale: 0.99,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 350,
      damping: 30,
      mass: 1,
      velocity: 0.5,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 10,
    transition: {
      duration: 0.15,
      ease: "easeOut",
    },
  },
};
export const modalVariants2: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
    y: 8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.18,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 6,
    transition: {
      duration: 0.12,
      ease: "easeOut",
    },
  },
};
export const panelVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -20,
    scale: 0.96,
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 32,
      mass: 0.8,
    },
  },

  exit: {
    opacity: 0,
    y: -16,
    scale: 0.98,
    transition: {
      duration: 0.18,
      ease: "easeOut",
    },
  },
};
/* 
 initial="hidden"
        animate="visible"
        exit="exit"
style={{
            willChange: "transform",
            backfaceVisibility: "hidden",
            WebkitFontSmoothing: "antialiased",
            MozOsxFontSmoothing: "grayscale",
          }} 
            */
