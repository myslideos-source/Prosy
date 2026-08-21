export type DemoProject = {
  id: string;
  category: string;
  title: string;
  scope: string;
  seed: number;
  image?: string;
};

/**
 * Platzhalterdaten — bis echte Projektfotos und -referenzen vorliegen.
 * Struktur ist so gebaut, dass echte Projekte 1:1 diese Felder ersetzen.
 */
export const demoProjects: DemoProject[] = [
  {
    id: "neubau-efh",
    category: "Neubau",
    title: "Elektroinstallation Einfamilienhaus",
    scope: "Komplette Hausinstallation, Zählerschrank, Netzwerktechnik",
    seed: 1,
  },
  {
    id: "sanierung-altbau",
    category: "Sanierung",
    title: "Modernisierung Altbau-Installation",
    scope: "Neuverkabelung, neue Unterverteilung, Sicherheitscheck",
    seed: 2,
    image: "/images/projects/altbau-sicherungskasten.jpg",
  },
  {
    id: "lichtkonzept",
    category: "Beleuchtung",
    title: "Lichtkonzept Wohnhaus",
    scope: "LED-Systeme, Akzentbeleuchtung, Außenbeleuchtung",
    seed: 3,
  },
  {
    id: "smart-home-efh",
    category: "Smart Home",
    title: "Smart-Home-Vorbereitung Neubau",
    scope: "Zentrale Steuerung, Licht- und Rollladenautomatisierung",
    seed: 4,
  },
  {
    id: "gewerbe-buero",
    category: "Gewerbe",
    title: "Elektrotechnik Büroeinheit",
    scope: "Bürobeleuchtung, Netzwerk, Unterverteilung",
    seed: 5,
  },
];
