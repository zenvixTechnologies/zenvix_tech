"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { ease } from "../motionPresets";

/**
 * Counts from 0 to `value` once it scrolls into view. The final number is
 * server-rendered (no hydration mismatch, readable without JS); the count is
 * written straight to the DOM so it never re-renders React per frame.
 */
export default function CountUp({ value, prefix = "", suffix = "", duration = 1.6, className = "" }) {
  const ref = useRef(null);
  // Fires on the first visible pixel: the parent <Reveal> card is still faded
  // out then, so the reset to 0 is never seen.
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduce) return undefined;
    const controls = animate(0, value, {
      duration,
      ease,
      onUpdate: (latest) => {
        node.textContent = `${prefix}${Math.round(latest).toLocaleString("en-IN")}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, prefix, suffix, duration]);

  return (
    <span className={`tabular-nums ${className}`} ref={ref}>
      {prefix}
      {value.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}
