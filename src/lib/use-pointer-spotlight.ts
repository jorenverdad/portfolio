"use client";

import { useCallback, useRef, type MouseEvent } from "react";
import { useMotionValue, useSpring, type SpringOptions } from "motion/react";

const DEFAULT_SPOTLIGHT_SPRING: SpringOptions = {
  stiffness: 300,
  damping: 30,
};

/**
 * Tracks pointer coordinates relative to an element using spring-smoothed MotionValues
 * without triggering React re-renders. Caches bounding rect on enter to avoid layout thrashing.
 */
export function usePointerSpotlight<T extends HTMLElement = HTMLElement>(
  springConfig: SpringOptions = DEFAULT_SPOTLIGHT_SPRING,
) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);
  const rectRef = useRef<DOMRect | null>(null);

  const onMouseEnter = useCallback((event: MouseEvent<T>) => {
    rectRef.current = event.currentTarget.getBoundingClientRect();
  }, []);

  const onMouseMove = useCallback(
    (event: MouseEvent<T>) => {
      if (!rectRef.current) {
        rectRef.current = event.currentTarget.getBoundingClientRect();
      }
      const rect = rectRef.current;
      rawX.set(event.clientX - rect.left);
      rawY.set(event.clientY - rect.top);
    },
    [rawX, rawY],
  );

  const onMouseLeave = useCallback(() => {
    rectRef.current = null;
  }, []);

  return {
    x,
    y,
    onMouseEnter,
    onMouseMove,
    onMouseLeave,
  };
}
