"use client";

import { m, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { useMounted } from "@/lib/use-mounted";

export function DrawLine() {
  const mounted = useMounted();
  const reduceMotion = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <svg
      ref={ref}
      className="growth-line"
      viewBox="0 0 240 96"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <m.path
        d="M0 78 C42 76 58 62 90 64 C124 66 146 36 174 42 C202 48 214 22 240 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        initial={
          mounted && !reduceMotion
            ? { pathLength: 0 }
            : false
        }
        animate={
          reduceMotion || inView
            ? { pathLength: 1 }
            : undefined
        }
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
