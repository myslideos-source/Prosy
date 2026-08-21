"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion, type MotionValue } from "framer-motion";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";

const steps = [
  { number: "01", title: "Planung", text: "Zunächst entsteht der Grundriss." },
  { number: "02", title: "Leitungswege", text: "Die elektrischen Leitungen werden eingezeichnet." },
  { number: "03", title: "Installation", text: "Steckdosen, Schalter und Verteiler entstehen." },
  { number: "04", title: "Technik", text: "Smart-Home- und Netzwerksysteme werden ergänzt." },
  { number: "05", title: "Energie", text: "Die Lichtpunkte schalten sich ein." },
];

const wallPath =
  "M60 40 H340 V220 H480 V40 H700 V420 H60 Z M340 40 V220 M60 220 H340 M480 220 H700 M480 40 V220";

const wirePath =
  "M80 60 H220 V200 M220 130 H400 V60 M400 130 V400 M400 250 H660 M540 250 V60";

const outlets = [
  { x: 100, y: 90 }, { x: 260, y: 190 }, { x: 420, y: 90 },
  { x: 620, y: 90 }, { x: 620, y: 380 }, { x: 100, y: 380 },
];

const techNodes = [
  { x: 400, y: 130, label: "Verteiler" },
  { x: 220, y: 130, label: "Netzwerk" },
];

const lightPoints = [
  { x: 160, y: 130 }, { x: 400, y: 300 }, { x: 600, y: 130 }, { x: 220, y: 340 },
];

export function ProcessReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const wireOpacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);
  const wireDraw = useTransform(scrollYProgress, [0.1, 0.35], [0, 1]);
  const installOpacity = useTransform(scrollYProgress, [0.35, 0.5], [0, 1]);
  const techOpacity = useTransform(scrollYProgress, [0.5, 0.68], [0, 1]);
  const energyOpacity = useTransform(scrollYProgress, [0.68, 0.9], [0, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0.75, 0.95], [0, 0.5]);

  const activeIndex = useTransform(scrollYProgress, (v) =>
    Math.min(4, Math.floor(v * 5))
  );

  return (
    <section ref={ref} className="relative bg-surface" style={{ height: "400vh" }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <Container className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Reveal>
              <p className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
                Prozess
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
                Von der Planung
                <br />
                bis zum ersten Licht.
              </h2>
            </Reveal>

            <ol className="mt-12 space-y-5">
              {steps.map((s, i) => (
                <StepRow key={s.number} step={s} index={i} activeIndex={activeIndex} />
              ))}
            </ol>
          </div>

          <div className="relative aspect-[7/5] w-full">
            <svg viewBox="0 0 760 460" className="h-full w-full" aria-hidden="true">
              <motion.rect
                x={0}
                y={0}
                width={760}
                height={460}
                fill="#D9FF43"
                style={{ opacity: glowOpacity }}
              />
              <path
                d={wallPath}
                fill="none"
                stroke="#3a4048"
                strokeWidth="2"
              />
              <motion.path
                d={wirePath}
                fill="none"
                stroke="#D9FF43"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ opacity: wireOpacity, pathLength: wireDraw }}
              />
              <motion.g style={{ opacity: installOpacity }}>
                {outlets.map((o, i) => (
                  <rect
                    key={i}
                    x={o.x - 6}
                    y={o.y - 6}
                    width={12}
                    height={12}
                    rx={2}
                    fill="#101316"
                    stroke="#D9FF43"
                    strokeWidth="1.5"
                  />
                ))}
              </motion.g>
              <motion.g style={{ opacity: techOpacity }}>
                {techNodes.map((n, i) => (
                  <g key={i}>
                    <circle cx={n.x} cy={n.y} r={8} fill="#1D2227" stroke="#D9FF43" strokeWidth="1.5" />
                    <text x={n.x} y={n.y - 16} textAnchor="middle" className="fill-[#A6ADB4] text-[11px]">
                      {n.label}
                    </text>
                  </g>
                ))}
              </motion.g>
              <motion.g style={{ opacity: energyOpacity }}>
                {lightPoints.map((p, i) => (
                  <circle
                    key={i}
                    cx={p.x}
                    cy={p.y}
                    r={7}
                    fill="#D9FF43"
                    style={{ filter: "drop-shadow(0 0 10px rgba(217,255,67,0.85))" }}
                  />
                ))}
              </motion.g>
            </svg>
          </div>
        </Container>
      </div>
    </section>
  );
}

function StepRow({
  step,
  index,
  activeIndex,
}: {
  step: (typeof steps)[number];
  index: number;
  activeIndex: MotionValue<number>;
}) {
  const opacity = useTransform(activeIndex, (i) => (i === index ? 1 : 0.35));
  return (
    <motion.li style={{ opacity }} className="flex items-start gap-4">
      <span className="font-mono text-sm tracking-widest text-accent">
        {step.number}
      </span>
      <div>
        <p className="text-lg font-bold text-ink">{step.title}</p>
        <p className="text-sm text-ink-muted">{step.text}</p>
      </div>
    </motion.li>
  );
}
