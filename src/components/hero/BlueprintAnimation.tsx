"use client";

import { motion, useReducedMotion } from "framer-motion";

const rooms = [
  { cx: 165, cy: 130 },
  { cx: 460, cy: 100 },
  { cx: 650, cy: 210 },
  { cx: 590, cy: 380 },
  { cx: 280, cy: 400 },
  { cx: 130, cy: 320 },
];

const energyPath =
  "M165 130 L460 100 L650 210 L590 380 L280 400 L130 320 L165 130";

export function BlueprintAnimation() {
  const reduce = useReducedMotion();
  const lineDuration = reduce ? 0 : 2.2;
  const lineDelay = reduce ? 0 : 0.4;

  return (
    <svg
      viewBox="0 0 760 480"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      {/* Static floorplan walls */}
      <g stroke="#262b31" strokeWidth="1.5" fill="none">
        <rect x="60" y="40" width="640" height="400" />
        <path d="M280 40 V180 M280 180 H700 M60 260 H280 M280 180 V440 M440 260 V440 M440 260 H700" />
        <path d="M60 320 H280" />
      </g>

      {/* Room fill hints */}
      <g fill="#171b1f" opacity="0.5">
        <rect x="61" y="41" width="218" height="138" />
        <rect x="281" y="41" width="418" height="138" />
        <rect x="441" y="180" width="258" height="79" />
        <rect x="441" y="261" width="258" height="178" />
        <rect x="281" y="181" width="159" height="258" />
        <rect x="61" y="261" width="218" height="178" />
      </g>

      {/* Energy line tracing through the plan */}
      <motion.path
        d={energyPath}
        fill="none"
        stroke="#D9FF43"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ pathLength: { duration: lineDuration, delay: lineDelay, ease: [0.65, 0, 0.35, 1] }, opacity: { duration: 0.3, delay: lineDelay } }}
        style={{ filter: "drop-shadow(0 0 6px rgba(217,255,67,0.65))" }}
      />

      {/* Light points activating per room */}
      {rooms.map((room, i) => (
        <motion.circle
          key={i}
          cx={room.cx}
          cy={room.cy}
          r={5}
          fill="#D9FF43"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: reduce ? 0 : lineDelay + lineDuration * ((i + 1) / rooms.length),
            duration: 0.4,
            ease: "easeOut",
          }}
          style={{ filter: "drop-shadow(0 0 8px rgba(217,255,67,0.8))" }}
        />
      ))}
    </svg>
  );
}
