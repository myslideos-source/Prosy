"use client";

import { useScroll, motion, useSpring, useTransform, type MotionValue } from "framer-motion";

const markers = [0.02, 0.2, 0.4, 0.6, 0.8, 0.98];

export function ScrollEnergyLine() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.3,
  });

  return (
    <div
      className="pointer-events-none fixed left-5 top-24 bottom-24 z-40 hidden w-px lg:block"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-border" />
      <motion.div
        className="absolute inset-x-0 top-0 origin-top bg-accent"
        style={{
          scaleY: smooth,
          height: "100%",
          boxShadow: "0 0 8px rgba(217,255,67,0.7)",
        }}
      />
      {markers.map((m) => (
        <Marker key={m} position={m} progress={smooth} />
      ))}
    </div>
  );
}

function Marker({
  position,
  progress,
}: {
  position: number;
  progress: MotionValue<number>;
}) {
  const rawOpacity = useTransform(progress, (v): number =>
    v >= position - 0.01 ? 1 : 0
  );
  const opacity = useSpring(rawOpacity, { stiffness: 200, damping: 30 });

  return (
    <span
      className="absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-surface-3"
      style={{ top: `${position * 100}%` }}
    >
      <motion.span
        className="absolute inset-0 rounded-full bg-accent"
        style={{ opacity, boxShadow: "0 0 10px rgba(217,255,67,0.9)" }}
      />
    </span>
  );
}
