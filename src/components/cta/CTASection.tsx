"use client";

import { motion } from "framer-motion";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { siteConfig } from "@/lib/site-config";

export function CTASection() {
  return (
    <section
      id="projekt-anfragen"
      className="relative overflow-hidden bg-bg py-32 md:py-44"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-40">
        <svg viewBox="0 0 800 2" className="w-full max-w-4xl" aria-hidden="true">
          <motion.line
            x1="0"
            y1="1"
            x2="800"
            y2="1"
            stroke="#D9FF43"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
            style={{ filter: "drop-shadow(0 0 6px rgba(217,255,67,0.6))" }}
          />
        </svg>
      </div>

      <Container className="relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
            Ihr nächstes Projekt
            <br />
            beginnt mit einem <span className="text-accent">Gespräch</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-xl text-lg text-ink-muted">
            Neubau, Modernisierung oder neue Gebäudetechnik – erzählen Sie
            uns kurz, was Sie vorhaben.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Button href="#kontakt">Projekt anfragen</Button>
            <Button href={siteConfig.phoneHref} variant="ghost">
              {siteConfig.phone}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
