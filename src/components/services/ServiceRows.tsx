"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionTitle } from "../ui/SectionTitle";
import { services } from "./data";
import { ProjectVisual } from "../projects/ProjectVisual";
import { cn } from "@/lib/utils";

export function ServiceRows() {
  const [active, setActive] = useState<string | null>(null);
  const activeService = services.find((s) => s.id === active);

  return (
    <section id="leistungen" className="relative bg-bg py-28 md:py-36">
      <Container>
        <SectionTitle
          eyebrow="Leistungen"
          title={
            <>
              Elektrotechnik, die
              <br />
              hält, was sie verspricht.
            </>
          }
          description="Sechs Leistungsbereiche. Ein Anspruch: saubere Planung, präzise Ausführung."
        />

        <div className="mt-16 grid grid-cols-1 items-start gap-x-12 lg:grid-cols-[1fr_380px]">
          <div className="border-t border-border">
            {services.map((service) => {
              const isActive = active === service.id;
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActive(service.id)}
                  onMouseLeave={() => setActive(null)}
                  className="group relative border-b border-border"
                >
                  <div className="grid grid-cols-1 items-center gap-6 py-8 md:grid-cols-[100px_1fr_auto] md:gap-10 md:py-10">
                    <span
                      className={cn(
                        "font-mono text-sm tracking-widest transition-colors duration-300",
                        isActive ? "text-accent" : "text-ink-faint"
                      )}
                    >
                      {service.number}
                    </span>

                    <div>
                      <h3
                        className={cn(
                          "text-3xl font-extrabold tracking-tight transition-colors duration-300 sm:text-4xl md:text-5xl",
                          isActive ? "text-accent" : "text-ink"
                        )}
                      >
                        {service.title}
                      </h3>
                      <p className="mt-2 max-w-md text-base text-ink-muted">
                        {service.tagline}
                      </p>

                      <motion.ul
                        initial={false}
                        animate={{
                          height: isActive ? "auto" : 0,
                          opacity: isActive ? 1 : 0,
                        }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="hidden flex-wrap gap-x-6 gap-y-2 overflow-hidden md:flex"
                      >
                        {service.bullets.map((b) => (
                          <li
                            key={b}
                            className="mt-4 flex items-center gap-2 text-sm text-ink-muted"
                          >
                            <span className="h-1 w-1 rounded-full bg-accent" />
                            {b}
                          </li>
                        ))}
                      </motion.ul>
                    </div>

                    <div className="flex items-center gap-4 justify-self-start md:justify-self-end">
                      <div
                        className={cn(
                          "flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-300",
                          isActive
                            ? "border-accent bg-accent text-accent-ink"
                            : "border-border text-ink-muted"
                        )}
                      >
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <ArrowRight
                        className={cn(
                          "hidden h-5 w-5 transition-all duration-300 md:block",
                          isActive
                            ? "translate-x-1 text-accent"
                            : "text-ink-faint"
                        )}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <ul className="mb-6 flex flex-wrap gap-x-5 gap-y-2 md:hidden">
                    {service.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-sm text-ink-muted"
                      >
                        <span className="h-1 w-1 rounded-full bg-accent" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="sticky top-32 hidden h-[480px] overflow-hidden rounded-2xl border border-border bg-surface-2 lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService?.id ?? "idle"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="relative h-full w-full"
              >
                {activeService?.image ? (
                  <Image
                    src={activeService.image}
                    alt={`${activeService.title} — ${activeService.tagline}`}
                    fill
                    sizes="380px"
                    className="object-cover"
                  />
                ) : (
                  <ProjectVisual
                    seed={
                      services.findIndex((s) => s.id === activeService?.id) + 1 ||
                      services.length + 1
                    }
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-surface-2 via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
