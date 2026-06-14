"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Scroll-reveal — stolen config: clarasight.com's custom reveal system
 * (860ms, cubic-bezier(0.16,1,0.3,1), y 18px, blur 8px, 55ms sibling stagger).
 * The blur-in is the stealable signature; reduced-motion users get plain fade.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section";
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 0.86, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </MotionTag>
  );
}
