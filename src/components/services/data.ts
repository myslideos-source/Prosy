import {
  Zap,
  Cpu,
  Lightbulb,
  Wrench,
  ShieldCheck,
  BatteryCharging,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  number: string;
  id: string;
  title: string;
  tagline: string;
  bullets: string[];
  icon: LucideIcon;
  image?: string;
};

export const services: Service[] = [
  {
    number: "01",
    id: "elektroinstallation",
    title: "Elektroinstallation",
    tagline: "Von der ersten Leitung bis zur fertigen Anlage.",
    bullets: [
      "Neubau & Altbau",
      "Neuverkabelung & Modernisierung",
      "Zählerschränke & Unterverteilungen",
      "Netzwerktechnik",
    ],
    icon: Zap,
    image: "/images/services/elektroinstallation-hausquerschnitt.jpg",
  },
  {
    number: "02",
    id: "smart-home",
    title: "Smart Home",
    tagline: "Gebäudetechnik, die mitdenkt.",
    bullets: [
      "Licht- & Rollladensteuerung",
      "Automatisierung",
      "Zentrale Steuerung",
      "Vorbereitung moderner Systeme",
    ],
    icon: Cpu,
  },
  {
    number: "03",
    id: "lichtplanung",
    title: "Lichtplanung",
    tagline: "Licht, das Räume gestaltet.",
    bullets: [
      "Innen- & Außenbeleuchtung",
      "LED-Systeme",
      "Akzent- & indirekte Beleuchtung",
      "Individuelle Lichtkonzepte",
    ],
    icon: Lightbulb,
    image: "/images/services/lichtkonzept-infografik.jpg",
  },
  {
    number: "04",
    id: "reparatur-service",
    title: "Reparatur & Service",
    tagline: "Schnelle Hilfe, wenn es darauf ankommt.",
    bullets: [
      "Fehlersuche & Störungsbehebung",
      "Reparaturen",
      "Defekte Leitungen & Sicherungen",
      "Kurzfristige Terminvergabe",
    ],
    icon: Wrench,
  },
  {
    number: "05",
    id: "sicherheit-pruefung",
    title: "Sicherheit & Prüfung",
    tagline: "Geprüfte Sicherheit für Ihre Anlage.",
    bullets: [
      "Elektrische Prüfungen",
      "Sicherheitschecks",
      "Prüfung vorhandener Installationen",
      "Anlagenprüfung",
    ],
    icon: ShieldCheck,
  },
  {
    number: "06",
    id: "energie-zukunft",
    title: "Energie & Zukunft",
    tagline: "Elektrotechnik für morgen.",
    bullets: [
      "Energieeffiziente Installationen",
      "Vorbereitung für PV & Wallbox",
      "Energiemanagement",
      "Zukunftssichere Planung",
    ],
    icon: BatteryCharging,
  },
];
