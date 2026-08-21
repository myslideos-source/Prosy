"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), reduce ? 0 : 1200);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-bg"
        >
          <svg viewBox="0 0 64 64" className="h-16 w-16 text-accent" fill="none">
            <motion.path
              d="M20 14 V50 M20 14 H36 A10 10 0 0 1 36 34 H20"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="square"
              strokeLinejoin="miter"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
            />
            <motion.circle
              cx="44"
              cy="14"
              r="3"
              fill="currentColor"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0.6, 1], scale: [0, 1.6, 1] }}
              transition={{ delay: 0.7, duration: 0.4 }}
              style={{ filter: "drop-shadow(0 0 8px rgba(217,255,67,0.9))" }}
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
