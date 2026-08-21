import Image from "next/image";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { siteConfig } from "@/lib/site-config";

export function About() {
  return (
    <section id="ueber-uns" className="relative bg-surface py-28 md:py-36">
      <Container className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
        <div>
          <Reveal>
            <p className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              Über uns
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
              Handwerk.
              <br />
              Technik.
              <br />
              <span className="text-accent">Lösungen.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-2xl border border-border">
              <Image
                src="/images/about/buero.jpg"
                alt="Arbeitsplatz für Planung und Beratung bei Elektrotechnik Prosy"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="space-y-6">
          <Reveal delay={0.1}>
            <p className="text-xl leading-relaxed text-ink">
              {siteConfig.name} steht für persönliche Beratung, zuverlässige
              Ausführung und moderne Elektrotechnik für Gebäude in{" "}
              {siteConfig.serviceArea}.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="text-base leading-relaxed text-ink-muted">
              Ob Neubau, Sanierung oder Gewerbeprojekt: Wir planen sauber,
              arbeiten präzise und sorgen dafür, dass Ihre Elektroinstallation
              zuverlässig funktioniert — heute und in Zukunft.
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-3">
              {["Sauber geplant.", "Sicher installiert.", "Persönlich betreut."].map(
                (item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span className="text-sm font-semibold text-ink">
                      {item}
                    </span>
                  </div>
                )
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
