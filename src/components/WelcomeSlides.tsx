"use client";

import { useEffect, useState } from "react";
import {
  Bike,
  Calendar,
  ChevronLeft,
  ChevronRight,
  CloudSun,
  Compass,
  Footprints,
  MapPin,
  Sparkles,
  X,
} from "lucide-react";

const STORAGE_KEY = "toutpres_hide_intro";

type HighlightIcon =
  | "compass"
  | "footprints"
  | "bike"
  | "calendar"
  | "cloud"
  | "map";

interface SlideItem {
  id: number;
  badge: string;
  headerTint: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  highlights: {
    label: string;
    detail: string;
    icon: HighlightIcon;
    iconBg: string;
  }[];
}

const SLIDES: SlideItem[] = [
  {
    id: 1,
    badge: "Bienvenue sur toutpres.org",
    headerTint: "bg-primary-tint",
    badgeColor: "text-primary",
    title: "Tout près de chez vous, dans la Somme",
    subtitle:
      "Votre portail local pour retrouver en un clin d'œil sorties, balades, patrimoine, services de proximité et météo.",
    highlights: [
      {
        label: "100 % pensé pour la Somme (80)",
        detail: "Des infos utiles et vérifiées, du littoral picard aux vallées et villages.",
        icon: "map",
        iconBg: "bg-territoire-tint text-territoire",
      },
      {
        label: "4 univers réunis au même endroit",
        detail: "Passez librement d'une brique à l'autre, sur mobile comme sur ordinateur.",
        icon: "compass",
        iconBg: "bg-primary-tint text-primary",
      },
    ],
  },
  {
    id: 2,
    badge: "Sortir & Balades",
    headerTint: "bg-balades-tint",
    badgeColor: "text-balades",
    title: "Des idées de sorties, à pied ou à vélo",
    subtitle:
      "Consultez l'agenda des événements près de chez vous ou composez une balade sur mesure parmi 600 sentiers, sites naturels et monuments.",
    highlights: [
      {
        label: "Agenda & sorties datées",
        detail: "Marchés, spectacles, expos et rendez-vous locaux classés par date et proximité.",
        icon: "calendar",
        iconBg: "bg-agenda-tint text-agenda",
      },
      {
        label: "Générateur d'idées de balades",
        detail: "Choisissez votre commune, votre temps et votre mode : à pied ou à vélo.",
        icon: "footprints",
        iconBg: "bg-balades-tint text-balades",
      },
      {
        label: "Tracés GPX & itinéraires",
        detail: "Visualisez les parcours sur la carte et lancez le guidage en un clic.",
        icon: "bike",
        iconBg: "bg-amber-tint text-amber-ink",
      },
    ],
  },
  {
    id: 3,
    badge: "Services & Météo",
    headerTint: "bg-meteo-tint",
    badgeColor: "text-meteo",
    title: "Pratique pour organiser votre journée",
    subtitle:
      "Retrouvez les services utiles autour de vous et vérifiez la météo locale avant de prendre la route ou les sentiers.",
    highlights: [
      {
        label: "Services & repères locaux",
        detail: "Accédez rapidement aux informations pratiques de votre secteur.",
        icon: "map",
        iconBg: "bg-territoire-tint text-territoire",
      },
      {
        label: "Météo dans la Somme",
        detail: "Anticipez le temps du jour pour adapter vos sorties et balades.",
        icon: "cloud",
        iconBg: "bg-meteo-tint text-meteo",
      },
    ],
  },
];

function SlideIcon({ name }: { name: HighlightIcon }) {
  switch (name) {
    case "footprints":
      return <Footprints className="h-4 w-4 shrink-0" aria-hidden />;
    case "bike":
      return <Bike className="h-4 w-4 shrink-0" aria-hidden />;
    case "calendar":
      return <Calendar className="h-4 w-4 shrink-0" aria-hidden />;
    case "cloud":
      return <CloudSun className="h-4 w-4 shrink-0" aria-hidden />;
    case "map":
      return <MapPin className="h-4 w-4 shrink-0" aria-hidden />;
    default:
      return <Compass className="h-4 w-4 shrink-0" aria-hidden />;
  }
}

export default function WelcomeSlides() {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  useEffect(() => {
    try {
      const hidden = window.localStorage.getItem(STORAGE_KEY);
      if (!hidden) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  function handleDismiss() {
    if (dontShowAgain) {
      try {
        window.localStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignorer si le stockage local est restreint
      }
    }
    setVisible(false);
  }

  if (!visible) return null;

  const current = SLIDES[step];
  const isLast = step === SLIDES.length - 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-slide-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-[2px]"
    >
      <div className="w-full max-w-xl rounded-card border border-line bg-surface shadow-card overflow-hidden">
        {/* En-tête charté selon l'univers de la slide */}
        <div
          className={`flex items-center justify-between gap-3 border-b border-line px-5 py-4 transition-colors ${current.headerTint}`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/logo-toutpres.svg"
              alt="Tout près ! dans la Somme"
              className="h-9 w-9 rounded-full object-cover shrink-0"
            />
            <span
              className={`inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-display font-bold border border-line truncate ${current.badgeColor}`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span>{current.badge}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Ignorer la présentation"
            className="min-h-10 min-w-10 inline-flex items-center justify-center rounded-control bg-surface border border-line text-ink hover:bg-sable transition cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>

        {/* Contenu de la slide */}
        <div className="p-5 sm:p-6 space-y-5">
          <div className="space-y-2">
            <h2
              id="welcome-slide-title"
              className="font-display text-h2 sm:text-2xl font-extrabold tracking-tight text-ink"
            >
              {current.title}
            </h2>
            <p className="text-body text-ink-soft leading-relaxed">
              {current.subtitle}
            </p>
          </div>

          <ul className="space-y-2.5">
            {current.highlights.map((item) => (
              <li
                key={item.label}
                className="flex items-start gap-3 rounded-control border border-line bg-sable p-3"
              >
                <div
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line ${item.iconBg}`}
                >
                  <SlideIcon name={item.icon} />
                </div>
                <div className="min-w-0">
                  <p className="text-small font-display font-bold text-ink">
                    {item.label}
                  </p>
                  <p className="text-small text-ink-soft leading-snug">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* Progression */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="text-xs font-display font-bold text-ink-soft">
              Étape {step + 1} sur {SLIDES.length}
            </span>

            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Slides de présentation"
            >
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === step}
                  aria-label={`Aller à la slide ${idx + 1}`}
                  onClick={() => setStep(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === step
                      ? "w-7 bg-primary"
                      : "w-2.5 bg-line hover:bg-ink-soft/40"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Case à cocher */}
          <label className="flex items-center gap-2.5 rounded-control bg-sable px-3.5 py-2.5 border border-line cursor-pointer select-none">
            <input
              type="checkbox"
              checked={dontShowAgain}
              onChange={(e) => setDontShowAgain(e.target.checked)}
              className="h-4 w-4 rounded border-line text-primary focus:ring-primary cursor-pointer"
            />
            <span className="text-small font-medium text-ink">
              Ne plus afficher au prochain lancement
            </span>
          </label>

          {/* Boutons d'action */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleDismiss}
              className="min-h-11 px-4 py-2 rounded-control bg-sable hover:bg-line/50 border border-line text-small font-display font-bold text-ink-soft hover:text-ink transition cursor-pointer"
            >
              Ignorer la présentation
            </button>

            <div className="flex items-center gap-2">
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((prev) => Math.max(0, prev - 1))}
                  className="min-h-11 inline-flex items-center gap-1 px-3.5 py-2 rounded-control bg-surface hover:bg-sable border border-line text-small font-display font-bold text-ink transition cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden />
                  <span>Précédent</span>
                </button>
              )}

              {!isLast ? (
                <button
                  type="button"
                  onClick={() =>
                    setStep((prev) => Math.min(SLIDES.length - 1, prev + 1))
                  }
                  className="min-h-11 inline-flex items-center gap-1.5 px-4 py-2 rounded-control bg-primary hover:bg-primary/90 text-white text-small font-display font-bold shadow-card transition cursor-pointer"
                >
                  <span>Suivant</span>
                  <ChevronRight className="h-4 w-4" aria-hidden />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="min-h-11 inline-flex items-center gap-1.5 px-5 py-2 rounded-control bg-primary hover:bg-primary/90 text-white text-small font-display font-bold shadow-card transition cursor-pointer"
                >
                  <span>Découvrir Tout près !</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
