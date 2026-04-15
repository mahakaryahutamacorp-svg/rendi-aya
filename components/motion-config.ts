import type { Transition } from "framer-motion";

/** Spring halus untuk mobile; ringan di CPU */
export const gentleSpring: Transition = {
  type: "spring",
  stiffness: 90,
  damping: 20,
  mass: 0.55,
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export const fadeUpItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: gentleSpring,
  },
};
