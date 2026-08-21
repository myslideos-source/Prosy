"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Home as HomeIcon,
  Hammer,
  AlertTriangle,
  Cpu,
  Lightbulb,
  Building2,
} from "lucide-react";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { cn } from "@/lib/utils";
import { dispatchProjectFinderResult } from "@/lib/project-finder-events";

const categories = [
  { id: "neubau", label: "Neubau", icon: HomeIcon },
  { id: "sanierung", label: "Sanierung", icon: Hammer },
  { id: "problem", label: "Elektroproblem", icon: AlertTriangle },
  { id: "smart-home", label: "Smart Home", icon: Cpu },
  { id: "beleuchtung", label: "Beleuchtung", icon: Lightbulb },
  { id: "gewerbe", label: "Gewerbe", icon: Building2 },
] as const;

const timelines = [
  { id: "asap", label: "So bald wie möglich" },
  { id: "1-3", label: "1–3 Monate" },
  { id: "3-6", label: "3–6 Monate" },
  { id: "later", label: "Später" },
] as const;

type Step = "category" | "timeline" | "done";

export function ProjectFinder() {
  const [step, setStep] = useState<Step>("category");
  const [category, setCategory] = useState<string | null>(null);
  const [timeline, setTimeline] = useState<string | null>(null);

  const categoryLabel = categories.find((c) => c.id === category)?.label ?? "";
  const timelineLabel = timelines.find((t) => t.id === timeline)?.label ?? "";

  function selectCategory(id: string) {
    setCategory(id);
    setStep("timeline");
  }

  function selectTimeline(id: string) {
    setTimeline(id);
    setStep("done");
    const label = timelines.find((t) => t.id === id)?.label ?? "";
    const catLabel = categories.find((c) => c.id === category)?.label ?? "";
    dispatchProjectFinderResult({
      category: catLabel,
      timeline: label,
      summary: `Projektart: ${catLabel} · Gewünschter Start: ${label}`,
    });
  }

  function reset() {
    setStep("category");
    setCategory(null);
    setTimeline(null);
  }

  return (
    <section className="relative bg-bg py-28 md:py-36">
      <Container className="max-w-3xl">
        <Reveal>
          <p className="mb-4 flex items-center justify-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            Projekt-Finder
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-center text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Was haben Sie vor?
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 rounded-3xl border border-border bg-surface-2 p-6 md:p-12">
            <AnimatePresence mode="wait">
              {step === "category" && (
                <motion.div
                  key="category"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4"
                >
                  {categories.map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => selectCategory(id)}
                      className="focus-ring group flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-8 text-center transition-all duration-300 hover:border-accent hover:bg-accent/5"
                    >
                      <Icon
                        className="h-7 w-7 text-ink-muted transition-colors group-hover:text-accent"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-ink">
                        {label}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}

              {step === "timeline" && (
                <motion.div
                  key="timeline"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="mb-6 text-center text-sm text-ink-muted">
                    {categoryLabel} — wann soll das Projekt starten?
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {timelines.map(({ id, label }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => selectTimeline(id)}
                        className="focus-ring rounded-2xl border border-border bg-surface px-6 py-5 text-left text-sm font-semibold text-ink transition-all duration-300 hover:border-accent hover:text-accent"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={reset}
                    className="focus-ring mt-6 text-xs text-ink-faint underline underline-offset-4 hover:text-ink-muted"
                  >
                    Zurück
                  </button>
                </motion.div>
              )}

              {step === "done" && (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="text-center"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                    {categoryLabel} · {timelineLabel}
                  </p>
                  <p className="mx-auto mt-4 max-w-md text-xl font-semibold text-ink">
                    Perfekt. Erzählen Sie uns kurz von Ihrem Projekt.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    <Button href="#kontakt">
                      Projekt unverbindlich anfragen
                    </Button>
                    <button
                      type="button"
                      onClick={reset}
                      className="focus-ring text-xs text-ink-faint underline underline-offset-4 hover:text-ink-muted"
                    >
                      Neu starten
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        <StepDots step={step} />
      </Container>
    </section>
  );
}

function StepDots({ step }: { step: Step }) {
  const steps: Step[] = ["category", "timeline", "done"];
  const index = steps.indexOf(step);
  return (
    <div className="mt-8 flex items-center justify-center gap-2">
      {steps.map((s, i) => (
        <span
          key={s}
          className={cn(
            "h-1.5 rounded-full transition-all duration-300",
            i === index ? "w-8 bg-accent" : "w-1.5 bg-border"
          )}
        />
      ))}
    </div>
  );
}
