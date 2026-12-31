"use client";

import { m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { useMounted } from "@/lib/use-mounted";

const easing = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easing },
  },
};

export function Stagger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotion();

  return (
    <m.div
      className={className}
      initial={
        mounted && !reduceMotion
          ? "hidden"
          : false
      }
      whileInView="visible"
      variants={containerVariants}
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <m.article
      className={className ? `stagger-motion ${className}` : "stagger-motion"}
      variants={itemVariants}
      whileHover={reduceMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.16, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </m.article>
  );
}
