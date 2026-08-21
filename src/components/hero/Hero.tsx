"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { BlueprintAnimation } from "./BlueprintAnimation";
import { siteConfig } from "@/lib/site-config";

const headlineDelay = 2.6;

export function Hero() {
  const reduce = useReducedMotion();
  const delay = reduce ? 0 : headlineDelay;

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-bg pt-20"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.55]">
        <div className="w-full max-w-5xl px-4">
          <BlueprintAnimation />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-bg/80" />

      <Container className="relative z-10">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay, duration: 0.6 }}
            className="mb-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent"
          >
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            Elektrotechnik Prosy · Crailsheim
          </motion.p>

          <h1 className="text-[13vw] font-extrabold leading-[0.95] tracking-tight text-ink sm:text-[9vw] md:text-[6.2vw] lg:text-[88px]">
            {["WIR BRINGEN", "ENERGIE", "INS GEBÄUDE."].map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className={`block ${line === "ENERGIE" ? "text-accent" : ""}`}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    delay: delay + i * 0.1,
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.5, duration: 0.7 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-ink-muted md:text-xl"
          >
            Moderne Elektroinstallationen für Neubau, Sanierung und Gewerbe
            in {siteConfig.serviceArea}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.65, duration: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button href="#projekt-anfragen">Projekt anfragen</Button>
            <Button href={siteConfig.phoneHref} variant="ghost">
              {siteConfig.phone}
            </Button>
          </motion.div>
        </div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 1, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-faint md:flex"
      >
        <span className="text-[11px] uppercase tracking-[0.25em]">Scrollen</span>
        <span className="h-10 w-px bg-gradient-to-b from-accent to-transparent" />
      </motion.div>
    </section>
  );
}
