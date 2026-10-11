import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts its children into view the first time they scroll on screen. */
export const Reveal = ({
  children,
  as = "div",
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  /** Rendered element, so the wrapper can sit validly inside lists. */
  as?: "div" | "li";
  delay?: number;
  y?: number;
  className?: string;
}) => {
  const reduceMotion = useReducedMotion();
  const Component = as === "li" ? motion.li : motion.div;

  return (
    <Component
      className={className}
      initial={reduceMotion ? undefined : { opacity: 0, y }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.65, ease: EASE, delay }}
    >
      {children}
    </Component>
  );
};
