"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Loader2, CheckCircle2, Phone, MapPin } from "lucide-react";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { siteConfig } from "@/lib/site-config";
import {
  PROJECT_FINDER_EVENT,
  type ProjectFinderResult,
} from "@/lib/project-finder-events";

const projectTypes = [
  "Neubau",
  "Sanierung",
  "Elektroproblem",
  "Smart Home",
  "Beleuchtung",
  "Gewerbe",
  "Sonstiges",
];

type Status = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [projectType, setProjectType] = useState("");

  useEffect(() => {
    function onFinderResult(e: Event) {
      const detail = (e as CustomEvent<ProjectFinderResult>).detail;
      if (!detail) return;
      setMessage(detail.summary);
      if (projectTypes.includes(detail.category)) {
        setProjectType(detail.category);
      }
    }
    window.addEventListener(PROJECT_FINDER_EVENT, onFinderResult);
    return () => window.removeEventListener(PROJECT_FINDER_EVENT, onFinderResult);
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/contact", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Fehler beim Senden");
      setStatus("success");
      form.reset();
      setMessage("");
      setProjectType("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="kontakt" className="relative bg-surface py-28 md:py-36">
      <Container className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <Reveal>
            <p className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              Kontakt
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl">
              Erzählen Sie uns
              <br />
              von Ihrem Projekt.
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 space-y-5">
              <a
                href={siteConfig.phoneHref}
                className="focus-ring flex items-center gap-4 text-xl font-bold text-ink transition-colors hover:text-accent"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                {siteConfig.phone}
              </a>
              <p className="flex items-start gap-4 text-ink-muted">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.zip} {siteConfig.address.city}
                </span>
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl border border-border bg-surface-2 p-6 md:p-10"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Name" name="name" required />
              <Field label="Telefon" name="phone" type="tel" />
            </div>
            <Field label="E-Mail" name="email" type="email" required />

            <div>
              <label
                htmlFor="projectType"
                className="mb-2 block text-sm font-medium text-ink-muted"
              >
                Projektart
              </label>
              <select
                id="projectType"
                name="projectType"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="focus-ring w-full rounded-xl border border-border bg-surface px-4 py-3.5 text-ink outline-none transition-colors focus:border-accent"
              >
                <option value="">Bitte wählen</option>
                {projectTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="projectStart"
                className="mb-2 block text-sm font-medium text-ink-muted"
              >
                Gewünschter Projektstart (optional)
              </label>
              <input
                id="projectStart"
                name="projectStart"
                type="text"
                placeholder="z. B. so bald wie möglich"
                className="focus-ring w-full rounded-xl border border-border bg-surface px-4 py-3.5 text-ink placeholder:text-ink-faint outline-none transition-colors focus:border-accent"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-ink-muted"
              >
                Nachricht
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="focus-ring w-full resize-none rounded-xl border border-border bg-surface px-4 py-3.5 text-ink placeholder:text-ink-faint outline-none transition-colors focus:border-accent"
                placeholder="Erzählen Sie uns kurz, was Sie vorhaben."
              />
            </div>

            <div>
              <label
                htmlFor="attachment"
                className="mb-2 block text-sm font-medium text-ink-muted"
              >
                Datei anhängen (optional)
              </label>
              <input
                id="attachment"
                name="attachment"
                type="file"
                className="focus-ring block w-full text-sm text-ink-muted file:mr-4 file:rounded-full file:border-0 file:bg-accent file:px-4 file:py-2 file:text-xs file:font-semibold file:text-accent-ink"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="focus-ring flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-sm font-semibold text-accent-ink transition-colors duration-300 hover:bg-ink disabled:opacity-60"
            >
              {status === "loading" && (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              )}
              {status === "success" ? (
                <>
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Anfrage gesendet
                </>
              ) : (
                "Anfrage senden"
              )}
            </button>

            {status === "error" && (
              <p role="alert" className="text-sm text-red-400">
                Da ist etwas schiefgelaufen. Bitte versuchen Sie es erneut
                oder rufen Sie uns direkt an.
              </p>
            )}
          </form>
        </Reveal>
      </Container>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-ink-muted">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="focus-ring w-full rounded-xl border border-border bg-surface px-4 py-3.5 text-ink outline-none transition-colors focus:border-accent"
      />
    </div>
  );
}
