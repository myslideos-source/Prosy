"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Power } from "lucide-react";
import { Container } from "./ui/Container";
import { LogoMark } from "./ui/Logo";
import { siteConfig, navLinks } from "@/lib/site-config";

export function Footer() {
  const [blackout, setBlackout] = useState(false);

  function triggerBlackout() {
    if (blackout) return;
    setBlackout(true);
    window.setTimeout(() => setBlackout(false), 950);
  }

  return (
    <footer className="relative overflow-hidden border-t border-border bg-bg pt-20">
      <Container>
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5 text-ink">
              <LogoMark className="h-7 w-7 text-accent" />
              <span className="text-lg font-extrabold tracking-tight">
                {siteConfig.name}
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-muted">
              {siteConfig.address.street}
              <br />
              {siteConfig.address.zip} {siteConfig.address.city}
              <br />
              <a
                href={siteConfig.phoneHref}
                className="focus-ring text-ink transition-colors hover:text-accent"
              >
                {siteConfig.phone}
              </a>
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint">
              Navigation
            </p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="focus-ring text-sm text-ink-muted transition-colors hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint">
              Rechtliches
            </p>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/datenschutz"
                  className="focus-ring text-sm text-ink-muted transition-colors hover:text-accent"
                >
                  Datenschutz
                </Link>
              </li>
              <li>
                <Link
                  href="/impressum"
                  className="focus-ring text-sm text-ink-muted transition-colors hover:text-accent"
                >
                  Impressum
                </Link>
              </li>
            </ul>

            <button
              type="button"
              onClick={triggerBlackout}
              className="focus-ring mt-8 hidden items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-ink-faint transition-colors hover:border-accent hover:text-accent md:inline-flex"
              aria-label="Strom kurz ausschalten"
            >
              <Power className="h-3.5 w-3.5" aria-hidden="true" />
              Strom
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-8 text-xs text-ink-faint sm:flex-row">
          <span>
            © {new Date().getFullYear()} {siteConfig.name}
          </span>
          <span>Crailsheim und Umgebung</span>
        </div>
      </Container>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden pb-2 text-center leading-none"
      >
        <span className="wordmark-outline text-[20vw] font-extrabold tracking-tighter sm:text-[16vw] md:text-[13vw]">
          PROSY
        </span>
      </div>

      <AnimatePresence>
        {blackout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.95, times: [0, 0.15, 0.75, 1] }}
            className="pointer-events-none fixed inset-0 z-[100] bg-black"
          />
        )}
      </AnimatePresence>
    </footer>
  );
}
