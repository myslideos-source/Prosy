export const siteConfig = {
  name: "Elektrotechnik Prosy",
  shortName: "Prosy",
  description:
    "Elektrotechnik Prosy in Crailsheim – moderne Elektroinstallationen, Gebäudetechnik, Lichtplanung und zuverlässiger Elektroservice für Privat- und Gewerbekunden.",
  url: "https://www.elektrotechnik-prosy.de",
  phone: "07957 9268798",
  phoneHref: "tel:+4979579268798",
  address: {
    street: "Hammersbachweg 3",
    zip: "74564",
    city: "Crailsheim",
    region: "Baden-Württemberg",
    country: "DE",
  },
  serviceArea: "Crailsheim und Umgebung",
} as const;

export const navLinks = [
  { label: "Leistungen", href: "#leistungen" },
  { label: "Projekte", href: "#projekte" },
  { label: "Über uns", href: "#ueber-uns" },
  { label: "Kontakt", href: "#kontakt" },
] as const;
