"use client";

import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  useRef,
  type ReactNode,
} from "react";
import { useMounted } from "@/lib/use-mounted";

const easing = [0.22, 1, 0.36, 1] as const;

export function HeroHeadline({ lines }: { lines: string[] }) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotion();

  return (
    <h1>
      {lines.map((line, index) => (
        <span className="hero-line" key={line}>
          <m.span
            style={{ scaleX: "var(--hero-scale, 1)", transformOrigin: "left" }}
            initial={mounted && !reduceMotion ? { y: "100%" } : false}
            animate={{ y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.05 + index * 0.08,
              ease: easing,
            }}
          >
            {line}
          </m.span>
        </span>
      ))}
    </h1>
  );
}

export function HeroCopy({ children }: { children: ReactNode }) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotion();

  return (
    <m.div
      className="hero-copy"
      initial={
        mounted && !reduceMotion
          ? { opacity: 0, y: 18 }
          : false
      }
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.48, ease: easing }}
    >
      {children}
    </m.div>
  );
}

export function HeroActions({ children }: { children: ReactNode }) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotion();

  return (
    <m.div
      className="hero-actions"
      initial={
        mounted && !reduceMotion
          ? { opacity: 0, y: 18 }
          : false
      }
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.62, ease: easing }}
    >
      {children}
    </m.div>
  );
}

export function HeroPortrait({ children }: { children: ReactNode }) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const shapeY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 12],
  );

  return (
    <m.div
      ref={ref}
      className="portrait-frame"
      initial={
        mounted && !reduceMotion
          ? { opacity: 0, scale: 0.96 }
          : false
      }
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, delay: 0.72, ease: easing }}
    >
      <m.div
        className="portrait-shape"
        style={{ y: shapeY }}
        aria-hidden="true"
      />
      {children}
    </m.div>
  );
}
