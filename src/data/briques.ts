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
      "Bulletins sectoriels dans la Somme, rafales de vent, créneaux secs, qualité de l'air et points de vigilance alimentés en continu par les données publiques météorologiques.",
    href: "https://meteo.toutpres.org/somme/",
    status: "active",
    badge: "Disponible",
    iconName: "cloud",
    accentColor: "lagoon",
    tiles: [
      {
        label: "Bulletin Somme (80)",
        href: "https://meteo.toutpres.org/somme/",
      },
      {
        label: "Tous les territoires",
        href: "https://meteo.toutpres.org/",
      },
    ],
  },
  {
    id: "vie-pratique",
    title: "Territoire & Vie pratique",
    subtitle: "Communes & services utiles",
    description:
      "Repères du quotidien par commune dans la Somme : mairies, services publics, lieux ressources, géolocalisation et coordonnées utiles.",
    href: "https://territoire.toutpres.org/somme/",
    status: "active",
    badge: "Disponible",
    iconName: "map",
    accentColor: "marsh",
    tiles: [
      {
        label: "Somme (80)",
        href: "https://territoire.toutpres.org/somme/",
      },
    ],
  },
  {
    id: "decouvertes",
    title: "Balades & Patrimoine",
    subtitle: "Itinéraires & pépites locales",
    description:
      "Parcours de découverte, sites naturels préservés, points d'intérêt culturels et idées de promenades accessibles toute l'année dans la Somme.",
    href: "https://balades.toutpres.org/",
    status: "active",
    badge: "Disponible",
    iconName: "compass",
    accentColor: "amber",
    tiles: [
      {
        label: "Somme (80)",
        href: "https://balades.toutpres.org/",
      },
    ],
  },
];
