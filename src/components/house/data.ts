export type Room = {
  id: string;
  label: string;
  systems: string[];
  x: number;
  y: number;
  w: number;
  h: number;
};

export const rooms: Room[] = [
  { id: "wohnzimmer", label: "Wohnzimmer", x: 40, y: 40, w: 220, h: 180, systems: ["Beleuchtung", "Steckdosen", "Netzwerk", "Smart Home"] },
  { id: "kueche", label: "Küche", x: 260, y: 40, w: 200, h: 180, systems: ["Starkstromanschlüsse", "Beleuchtung", "Steckdosenleisten"] },
  { id: "schlafzimmer", label: "Schlafzimmer", x: 460, y: 40, w: 200, h: 180, systems: ["Beleuchtung", "Steckdosen", "Rollladensteuerung"] },
  { id: "technikraum", label: "Technikraum", x: 40, y: 220, w: 220, h: 180, systems: ["Zählerschrank", "Unterverteilung", "Gebäudetechnik"] },
  { id: "garage", label: "Garage", x: 260, y: 220, w: 200, h: 180, systems: ["Stromversorgung", "Wallbox-Vorbereitung", "Beleuchtung"] },
  { id: "aussenbereich", label: "Außenbereich", x: 460, y: 220, w: 200, h: 180, systems: ["Außenbeleuchtung", "Wetterfeste Steckdosen", "Gartenbeleuchtung"] },
];

export const technikraumId = "technikraum";
