"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Seconds to wait before the element enters. */
  delay?: number;
  /** Vertical travel in pixels. */
  y?: number;
  className?: string;
}

/**
 * Scroll-triggered entrance. Transform + opacity only, runs once. Server and
 * client always render the same markup; reduced-motion visitors and no-JS
 * visitors are handled by `[data-reveal]` rules in globals.css / layout.tsx.
 */
export function Reveal({ children, delay = 0, y = 32, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      data-reveal=""
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
