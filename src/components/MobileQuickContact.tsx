"use client";

import { Phone, MessageSquare } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function MobileQuickContact() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 flex gap-2 md:hidden">
      <a
        href={siteConfig.phoneHref}
        className="focus-ring flex flex-1 items-center justify-center gap-2 rounded-full border border-border bg-bg/90 py-3.5 text-sm font-semibold text-ink backdrop-blur-xl"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Anrufen
      </a>
      <a
        href="#kontakt"
        className="focus-ring flex flex-1 items-center justify-center gap-2 rounded-full bg-accent py-3.5 text-sm font-semibold text-accent-ink"
      >
        <MessageSquare className="h-4 w-4" aria-hidden="true" />
        Anfragen
      </a>
    </div>
  );
}
