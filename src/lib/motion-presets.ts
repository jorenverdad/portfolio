import type { Variants } from "motion/react";

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 450,
  damping: 32,
};

export const SPRING_SMOOTH = {
  type: "spring" as const,
  bounce: 0,
  visualDuration: 0.45,
};

export const SPRING_PILL = {
  type: "spring" as const,
  stiffness: 360,
  damping: 30,
};

export const SPRING_GENTLE = {
  type: "spring" as const,
  bounce: 0.12,
  visualDuration: 0.5,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
  margin: "-60px",
} as const;

export const SECTION_HEADER_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: SPRING_SMOOTH,
  },
};

export const STAGGER_CONTAINER_VARIANTS: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const STAGGER_ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: SPRING_SMOOTH,
  },
};
