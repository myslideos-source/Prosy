"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function LogoMark({
  className,
  animate = false,
}: {
  className?: string;
  animate?: boolean;
}) {
  const pathProps = animate
    ? {
        initial: { pathLength: 0 },
        animate: { pathLength: 1 },
        transition: { duration: 1.1, ease: [0.65, 0, 0.35, 1] as const },
      }
    : {};

  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("h-8 w-8", className)}
      fill="none"
      aria-hidden="true"
    >
      <motion.path
        d="M20 14 V50 M20 14 H36 A10 10 0 0 1 36 34 H20"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="square"
        strokeLinejoin="miter"
        {...pathProps}
      />
      <motion.circle
        cx="44"
        cy="14"
        r="3"
        fill="currentColor"
        initial={animate ? { opacity: 0, scale: 0 } : undefined}
        animate={animate ? { opacity: 1, scale: 1 } : undefined}
        transition={animate ? { delay: 1, duration: 0.3 } : undefined}
      />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-extrabold tracking-tight", className)}>
      PROSY
    </span>
  );
}
