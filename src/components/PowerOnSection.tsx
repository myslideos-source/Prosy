"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { Container } from "./ui/Container";

export function PowerOnSection() {
  const [on, setOn] = useState(false);

  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="relative h-[85vh] min-h-[560px] w-full">
        <Image
          src="/images/power-on/off.jpg"
          alt="Wohnzimmer im Dämmerlicht, noch ohne Beleuchtung"
          fill
          priority={false}
          sizes="100vw"
          className="object-cover"
        />

        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: on ? 1 : 0 }}
          transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
        >
          <Image
            src="/images/power-on/on.jpg"
            alt="Dasselbe Wohnzimmer mit warmer indirekter Beleuchtung"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-bg/50" />

        <Container className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <motion.p
            initial={false}
            animate={{ opacity: on ? 1 : 0.7 }}
            transition={{ duration: 0.8 }}
            className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-accent"
          >
            Elektrotechnik erleben
          </motion.p>

          <h2 className="mx-auto max-w-2xl text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl">
            {on ? "Alles unter Strom." : "Noch dunkel."}
          </h2>

          {!on && (
            <motion.button
              type="button"
              onClick={() => setOn(true)}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              className="focus-ring mx-auto mt-10 flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-bold text-accent-ink shadow-[0_0_40px_rgba(217,255,67,0.35)] transition-transform hover:scale-105"
            >
              <Zap className="h-4 w-4" aria-hidden="true" />
              Strom einschalten
            </motion.button>
          )}

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mx-auto mt-8 max-w-md text-lg text-ink-muted"
          >
            Gute Elektrotechnik merkt man erst, wenn alles funktioniert.
          </motion.p>

          <div className="pointer-events-none relative mx-auto mt-12 h-1 w-full max-w-md overflow-hidden rounded-full bg-border/60">
            <motion.div
              className="h-full bg-accent"
              initial={{ x: "-100%" }}
              animate={on ? { x: "0%" } : { x: "-100%" }}
              transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
              style={{ boxShadow: "0 0 12px rgba(217,255,67,0.8)" }}
            />
          </div>
        </Container>
      </div>
    </section>
  );
}
