"use client";

import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, type ReactNode } from "react";

export function TimelineProgress({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"],
  });
  const scaleY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [1, 1] : [0, 1],
  );

  return (
    <m.div ref={ref} className={className}>
      <m.div
        className="timeline-progress"
        style={{ scaleY }}
        aria-hidden="true"
      />
      {children}
    </m.div>
  );
}
