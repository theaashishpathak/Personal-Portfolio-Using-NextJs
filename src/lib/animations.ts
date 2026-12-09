import type { Transition, Variants } from "framer-motion";

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const DEFAULT_TRANSITION: Transition = {
  duration: 0.55,
  ease: EASE_OUT
};

export const VIEWPORT_ONCE = {
  once: true,
  margin: "-60px"
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: DEFAULT_TRANSITION
  }
};
