"use client";

import {
  animate,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useMounted } from "@/lib/use-mounted";

export function CountUp({
  to,
  suffix = "",
  decimals = 0,
}: {
  to: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduceMotion = useReducedMotion();
  const mounted = useMounted();
  const [display, setDisplay] = useState(to);

  useEffect(() => {
    if (!mounted || !inView) return;
    if (reduceMotion) {
      return;
    }

    const controls = animate(0, to, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (value) => {
        setDisplay(
          decimals > 0
            ? Number(value.toFixed(decimals))
            : Math.round(value),
        );
      },
    });

    return () => controls.stop();
  }, [decimals, inView, mounted, reduceMotion, to]);

  return (
    <strong ref={ref} className="count-up">
      {decimals > 0 ? display.toFixed(decimals) : display}
      {suffix}
    </strong>
  );
}
