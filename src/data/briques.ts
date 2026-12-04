export type BriqueStatus = "active" | "bientot";

export interface BriqueTile {
  label: string;
  href: string;
}

export interface BriqueItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  status: BriqueStatus;
  badge?: string;
  iconName: "calendar" | "cloud" | "map" | "compass";
  accentColor: "sea" | "marsh" | "lagoon" | "amber";
  tiles?: BriqueTile[];
}

export const BRIQUES: BriqueItem[] = [
  {
    id: "sortir-somme",
    title: "Sortir dans la Somme",
    subtitle: "Agenda & idées de sorties",
    description:
      "Marchés, réderies, concerts, expositions, patrimoine et balades nature d'Amiens à la Baie de Somme. Données vérifiées et mises à jour automatiquement.",
    href: "https://sortirdanslasomme.toutpres.org/",
    status: "active",
    badge: "Disponible",
    iconName: "calendar",
    accentColor: "sea",
    tiles: [
      {
        label: "Autour de moi",
        href: "https://sortirdanslasomme.toutpres.org/autour-de-moi/",
      },
      {
        label: "Plan B météo",
        href: "https://sortirdanslasomme.toutpres.org/plan-b-meteo/",
      },
      {
        label: "Sortie surprise",
        href: "https://sortirdanslasomme.toutpres.org/sortie-surprise/",
      },
    ],
  },
  {
    id: "meteo-locale",
    title: "Météo & Conditions locales",
    subtitle: "Prévisions, vigilances & littoral",
    description:
      "Bulletins communaux, rafales de vent, indices de balade et vigilances officielles alimentés en continu par les données publiques météorologiques.",
    href: "#",
    status: "bientot",
    badge: "En préparation",
    iconName: "cloud",
    accentColor: "lagoon",
  },
  {
    id: "vie-pratique",
    title: "Territoire & Vie pratique",
    subtitle: "Communes, marchés & services",
    description:
      "Repères du quotidien par commune : jours de marché hebdomadaires, équipements publics, lieux ressources et informations territoriales ouvertes.",
    href: "#",
    status: "bientot",
    badge: "À venir",
    iconName: "map",
    accentColor: "marsh",
  },
  {
    id: "decouvertes",
    title: "Balades & Patrimoine",
    subtitle: "Itinéraires & pépites locales",
    description:
      "Parcours de découverte, sites naturels préservés, points d'intérêt culturels et idées de promenades accessibles toute l'année.",
    href: "#",
    status: "bientot",
    badge: "À venir",
    iconName: "compass",
    accentColor: "amber",
  },
];
