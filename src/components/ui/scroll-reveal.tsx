"use client";

import React, { useMemo } from "react";
import { m, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";
import { SPRING_SMOOTH } from "@/lib/motion-presets";

export interface ScrollRevealProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly delay?: number;
  readonly duration?: number;
  readonly yOffset?: number;
  readonly threshold?: number;
  readonly rootMargin?: string;
  readonly once?: boolean;
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  duration = SPRING_SMOOTH.visualDuration,
  yOffset = 24,
  threshold = 0.15,
  rootMargin = "0px 0px -60px 0px",
  once = true,
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  const variants: Variants = useMemo(
    () => ({
      hidden: {
        opacity: 0,
        y: shouldReduceMotion ? 0 : yOffset,
      },
      show: {
        opacity: 1,
        y: 0,
        transition: shouldReduceMotion
          ? { duration: 0.2 }
          : {
              type: "spring",
              bounce: 0,
              visualDuration: duration,
              delay,
            },
      },
    }),
    [shouldReduceMotion, yOffset, duration, delay],
  );

  const viewportConfig = useMemo(
    () => ({
      once,
      amount: threshold,
      margin: rootMargin,
    }),
    [once, threshold, rootMargin],
  );

  return (
    <m.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={viewportConfig}
      className={cn(className)}
    >
      {children}
    </m.div>
  );
}
