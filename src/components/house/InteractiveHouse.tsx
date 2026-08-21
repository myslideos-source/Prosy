"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "../ui/Container";
import { SectionTitle } from "../ui/SectionTitle";
import { Reveal } from "../ui/Reveal";
import { rooms, technikraumId } from "./data";
import { cn } from "@/lib/utils";

const center = (r: (typeof rooms)[number]) => ({
  x: r.x + r.w / 2,
  y: r.y + r.h / 2,
});

export function InteractiveHouse() {
  const [active, setActive] = useState(technikraumId);
  const activeRoom = rooms.find((r) => r.id === active) ?? rooms[0];
  const source = rooms.find((r) => r.id === technikraumId)!;
  const srcC = center(source);

  return (
    <section className="relative bg-surface py-28 md:py-36">
      <Container>
        <SectionTitle
          eyebrow="Zuhause"
          title="Was können wir für Ihr Zuhause tun?"
          description="Jeder Raum hat eigene Anforderungen an Strom, Licht und Technik. Wählen Sie einen Bereich."
        />

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <Reveal>
            <svg
              viewBox="0 0 700 440"
              className="w-full"
              role="img"
              aria-label="Interaktiver Hausgrundriss"
            >
              {/* connecting lines from Technikraum to each room */}
              {rooms
                .filter((r) => r.id !== technikraumId)
                .map((r) => {
                  const c = center(r);
                  const isActive = active === r.id;
                  return (
                    <motion.line
                      key={r.id}
                      x1={srcC.x}
                      y1={srcC.y}
                      x2={c.x}
                      y2={c.y}
                      stroke={isActive ? "#D9FF43" : "#262b31"}
                      strokeWidth={isActive ? 2 : 1}
                      animate={{
                        stroke: isActive ? "#D9FF43" : "#262b31",
                        strokeWidth: isActive ? 2 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      style={
                        isActive
                          ? { filter: "drop-shadow(0 0 5px rgba(217,255,67,0.7))" }
                          : undefined
                      }
                    />
                  );
                })}

              {rooms.map((r) => {
                const isActive = active === r.id;
                const c = center(r);
                return (
                  <g key={r.id}>
                    <motion.rect
                      x={r.x}
                      y={r.y}
                      width={r.w}
                      height={r.h}
                      initial={false}
                      animate={{
                        fill: isActive ? "rgba(217,255,67,0.08)" : "#171b1f",
                        stroke: isActive ? "#D9FF43" : "#262b31",
                      }}
                      transition={{ duration: 0.3 }}
                      strokeWidth={1.5}
                      className="cursor-pointer focus-ring"
                      tabIndex={0}
                      role="button"
                      aria-pressed={isActive}
                      aria-label={r.label}
                      onMouseEnter={() => setActive(r.id)}
                      onFocus={() => setActive(r.id)}
                      onClick={() => setActive(r.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") setActive(r.id);
                      }}
                    />
                    <text
                      x={c.x}
                      y={c.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className={cn(
                        "pointer-events-none select-none text-[15px] font-semibold transition-colors",
                        isActive ? "fill-accent" : "fill-[#A6ADB4]"
                      )}
                    >
                      {r.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border bg-surface-2 p-8 md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                {activeRoom.label}
              </p>
              <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-ink">
                Relevante Systeme
              </h3>
              <ul className="mt-6 space-y-3">
                {activeRoom.systems.map((s) => (
                  <li
                    key={s}
                    className="flex items-center gap-3 border-b border-border pb-3 text-ink-muted last:border-0"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
