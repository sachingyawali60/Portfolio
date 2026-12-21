"use client";

import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <m.div
      className="scroll-progress"
      style={{ scaleX: reduceMotion ? 1 : scaleX }}
      aria-hidden="true"
    />
  );
}
