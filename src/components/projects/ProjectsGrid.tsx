"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "../ui/Container";
import { SectionTitle } from "../ui/SectionTitle";
import { Reveal } from "../ui/Reveal";
import { demoProjects } from "./data";
import { ProjectVisual } from "./ProjectVisual";
import { cn } from "@/lib/utils";

export function ProjectsGrid() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="projekte" className="relative bg-bg py-28 md:py-36">
      <Container>
        <SectionTitle
          eyebrow="Projekte"
          title="Projekte, die unter Strom stehen."
          description="Eine Auswahl typischer Aufgaben — als Beispiel für den Umfang unserer Arbeit."
        />

        <Reveal delay={0.05}>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium text-ink-faint">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Platzhalterdaten — echte Projektfotos folgen in Kürze
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {demoProjects.map((p) => (
            <div
              key={p.id}
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface-2"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <div
                  className={cn(
                    "relative h-full w-full transition-transform duration-700 ease-out",
                    hovered === p.id && "scale-110"
                  )}
                >
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt={`${p.title} — ${p.scope}`}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <ProjectVisual seed={p.seed} />
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-2 via-transparent to-transparent" />
                <span className="absolute right-4 top-4 rounded-full bg-bg/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink-faint backdrop-blur">
                  Demo
                </span>
                <span className="absolute left-4 top-4 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent">
                  {p.category}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold tracking-tight text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{p.scope}</p>
                <p className="mt-3 text-xs text-ink-faint">
                  {p.category} · Crailsheim und Umgebung
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
