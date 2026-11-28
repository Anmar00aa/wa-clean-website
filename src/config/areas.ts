// Alle Orte im Einsatzgebiet – eine Quelle für Karte, Startseite und
// Einsatzgebiet-Seite. Koordinaten: Stadtzentren (öffentlich bekannt).
export type AreaKind = "office" | "soon" | "area";

export interface Area {
  name: string;
  short: string; // kurzer Name für Chips/Pins
  href: string;
  hrefEn?: string;
  lat: number;
  lng: number;
  kind: AreaKind;
  tag: string; // kurze Info im Popup/Chip (DE)
  tagEn: string;
  text: string; // 1–2 Sätze für das Karten-Popup (DE)
  textEn: string;
  core?: boolean; // gehört zum Kartenausschnitt beim Laden
}

export const areas: Area[] = [
  {
    name: "Wiesbaden", short: "Wiesbaden", href: "/gebaeudereinigung-wiesbaden/", hrefEn: "/en/wiesbaden/",
    lat: 50.0782, lng: 8.2398, kind: "office", core: true,
    tag: "Hauptniederlassung", tagEn: "Head office",
    text: "Büro-, Unterhalts-, Treppenhaus- und Fensterreinigung in allen Stadtteilen. Ansprechpartner: Wael Alsaad.",
    textEn: "Office, maintenance, stairwell and window cleaning in every district. Contact: Wael Alsaad.",
  },
  {
    name: "Oestrich-Winkel", short: "Oestrich-Winkel", href: "/gebaeudereinigung-oestrich-winkel/",
    lat: 50.0308, lng: 7.9724, kind: "office", core: true,
    tag: "Standort Rheingau", tagEn: "Rheingau office",
    text: "Unser Rheingau-Standort: Weingüter, Gastronomie, Büros und Privathaushalte. Ansprechpartner: Anmar Alemarah.",
    textEn: "Our Rheingau office: wineries, restaurants, offices and homes. Contact: Anmar Alemarah.",
  },
  {
    name: "Mainz", short: "Mainz", href: "/gebaeudereinigung-mainz/", hrefEn: "/en/mainz/",
    lat: 49.9929, lng: 8.2473, kind: "soon", core: true,
    tag: "Schon im Einsatz · Büro demnächst", tagEn: "Already active · office soon",
    text: "Für Unternehmen, Kanzleien und Hausverwaltungen in Innenstadt, Neustadt, Gonsenheim und mehr.",
    textEn: "For companies, law firms and property managers across Mainz.",
  },
  {
    name: "Eltville am Rhein", short: "Eltville", href: "/gebaeudereinigung-eltville/",
    lat: 50.0273, lng: 8.1197, kind: "area", core: true,
    tag: "ca. 8 km vom Standort", tagEn: "approx. 8 km away",
    text: "Weingüter, historische Gebäude und Wohnanlagen in der Rosenstadt.",
    textEn: "Wineries, historic buildings and residential complexes.",
  },
  {
    name: "Geisenheim", short: "Geisenheim", href: "/gebaeudereinigung-geisenheim/",
    lat: 49.9856, lng: 7.9614, kind: "area", core: true,
    tag: "ca. 5 km vom Standort", tagEn: "approx. 5 km away",
    text: "Unternehmen, Bildungseinrichtungen und Privathaushalte – nah an der Hochschule.",
    textEn: "Businesses, education and private homes.",
  },
  {
    name: "Rüdesheim am Rhein", short: "Rüdesheim", href: "/gebaeudereinigung-ruedesheim/",
    lat: 49.9786, lng: 7.9098, kind: "area", core: true,
    tag: "ca. 10 km vom Standort", tagEn: "approx. 10 km away",
    text: "Gastronomie, Pensionen und Geschäfte – auch kurzfristig in der Saison.",
    textEn: "Restaurants, guesthouses and shops – also at short notice.",
  },
  {
    name: "Taunusstein", short: "Taunusstein", href: "/gebaeudereinigung-taunusstein/",
    lat: 50.1436, lng: 8.1525, kind: "area", core: true,
    tag: "direkt hinter Wiesbaden", tagEn: "right behind Wiesbaden",
    text: "Wohnanlagen, Praxen und Büros in allen zehn Stadtteilen.",
    textEn: "Residential complexes, practices and offices.",
  },
  {
    name: "Niedernhausen", short: "Niedernhausen", href: "/gebaeudereinigung-niedernhausen/",
    lat: 50.1617, lng: 8.3133, kind: "area", core: true,
    tag: "an der A 3", tagEn: "on the A3",
    text: "Wohnanlagen, Praxen, Büros – plus Umzüge und Entrümpelungen.",
    textEn: "Residential, practices, offices – plus moves and clearances.",
  },
  {
    name: "Hochheim am Main", short: "Hochheim", href: "/gebaeudereinigung-hochheim/",
    lat: 50.0144, lng: 8.3523, kind: "area", core: true,
    tag: "wenige Minuten von Wiesbaden", tagEn: "minutes from Wiesbaden",
    text: "Weingüter, Gastronomie, Büros und Wohnanlagen in Hochheim und Massenheim.",
    textEn: "Wineries, restaurants, offices and homes.",
  },
  {
    name: "Flörsheim am Main", short: "Flörsheim", href: "/gebaeudereinigung-floersheim/",
    lat: 50.0128, lng: 8.428, kind: "area", core: true,
    tag: "zwischen Wiesbaden & Frankfurt", tagEn: "between Wiesbaden & Frankfurt",
    text: "Büros, Gewerbe- und Logistikflächen sowie Wohnanlagen.",
    textEn: "Offices, commercial and logistics space, residential.",
  },
  {
    name: "Rüsselsheim am Main", short: "Rüsselsheim", href: "/gebaeudereinigung-ruesselsheim/",
    lat: 49.9926, lng: 8.4116, kind: "area", core: true,
    tag: "Gewerbe & Praxen", tagEn: "Commercial & practices",
    text: "Büro-, Gewerbe- und Praxisreinigung sowie Treppenhäuser in allen Stadtteilen.",
    textEn: "Office, commercial and practice cleaning plus stairwells.",
  },
  {
    name: "Frankfurt am Main", short: "Frankfurt", href: "/gebaeudereinigung-frankfurt/",
    lat: 50.1109, lng: 8.6821, kind: "area", core: false,
    tag: "von Wiesbaden aus", tagEn: "served from Wiesbaden",
    text: "Büros, Praxen und Gewerbeobjekte – dazu Umzüge und Möbelmontage.",
    textEn: "Offices, practices and commercial sites – plus moves.",
  },
];
