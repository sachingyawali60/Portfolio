"use client";

import { m, useInView, useReducedMotion } from "framer-motion";
import {
  createContext,
  useContext,
  useRef,
  type ReactNode,
} from "react";
import { useMounted } from "@/lib/use-mounted";

const easing = [0.22, 1, 0.36, 1] as const;
const RevealInViewContext = createContext<boolean | null>(null);

function RevealItem({
  children,
  delay,
  className,
  inView,
}: {
  children: ReactNode;
  delay: number;
  className?: string;
  inView: boolean;
}) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotion();

  return (
    <m.div
      className={className ? `reveal-motion ${className}` : "reveal-motion"}
      initial={
        mounted && !reduceMotion
          ? { opacity: 0, y: 18 }
          : false
      }
      animate={mounted && (inView || reduceMotion) ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.55, delay, ease: easing }}
    >
      {children}
    </m.div>
  );
}

function StandaloneReveal({
  children,
  delay,
  className,
}: {
  children: ReactNode;
  delay: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <div ref={ref}>
      <RevealItem delay={delay} className={className} inView={inView}>
        {children}
      </RevealItem>
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const groupInView = useContext(RevealInViewContext);

  if (groupInView !== null) {
    return (
      <RevealItem delay={delay} className={className} inView={groupInView}>
        {children}
      </RevealItem>
    );
  }

  return (
    <StandaloneReveal delay={delay} className={className}>
      {children}
    </StandaloneReveal>
  );
}

export function RevealGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <div ref={ref} className={className}>
      <RevealInViewContext.Provider value={inView}>
        {children}
      </RevealInViewContext.Provider>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotion();
  const groupInView = useContext(RevealInViewContext);

  return (
    <Reveal>
      <div className="section-heading">
        <span className="eyebrow">{eyebrow}</span>
        <m.span
          className="section-rule"
          initial={
            mounted && !reduceMotion
              ? { scaleX: 0 }
              : false
          }
          animate={
            mounted && (groupInView || reduceMotion)
              ? { scaleX: 1 }
              : undefined
          }
          transition={{ duration: 0.55, ease: easing }}
          aria-hidden="true"
        />
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </Reveal>
  );
}
