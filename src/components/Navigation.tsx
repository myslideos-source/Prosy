"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Container } from "./ui/Container";
import { LogoMark, Wordmark } from "./ui/Logo";
import { Button } from "./ui/Button";
import { navLinks, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-border/60 bg-bg/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <Container className="flex h-20 items-center justify-between">
          <Link
            href="#top"
            className="focus-ring flex items-center gap-2.5 text-ink"
            aria-label="Elektrotechnik Prosy – Startseite"
          >
            <LogoMark className="h-7 w-7 text-accent" />
            <Wordmark className="text-lg" />
          </Link>

          <nav
            className="hidden items-center gap-10 md:flex"
            aria-label="Hauptnavigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="focus-ring group relative text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button href="#projekt-anfragen" className="!px-6 !py-3 text-xs">
              Projekt starten
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="focus-ring flex items-center justify-center rounded-full border border-border p-3 text-ink md:hidden"
            aria-label="Menü öffnen"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </Container>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex flex-col bg-bg md:hidden"
          >
            <Container className="flex h-20 items-center justify-between">
              <span className="flex items-center gap-2.5 text-ink">
                <LogoMark className="h-7 w-7 text-accent" />
                <Wordmark className="text-lg" />
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="focus-ring flex items-center justify-center rounded-full border border-border p-3 text-ink"
                aria-label="Menü schließen"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </Container>

            <nav
              className="flex flex-1 flex-col justify-center gap-2 px-6"
              aria-label="Mobile Navigation"
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="focus-ring block border-b border-border py-5 text-4xl font-extrabold tracking-tight text-ink transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <Container className="mb-10 flex flex-col gap-4 border-t border-border pt-8">
              <a
                href={siteConfig.phoneHref}
                className="focus-ring flex items-center gap-3 text-xl font-semibold text-ink"
              >
                <Phone className="h-5 w-5 text-accent" aria-hidden="true" />
                {siteConfig.phone}
              </a>
              <p className="text-sm text-ink-muted">
                {siteConfig.address.street}, {siteConfig.address.zip}{" "}
                {siteConfig.address.city}
              </p>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
