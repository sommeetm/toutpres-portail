"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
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
const SWIPE_THRESHOLD_PX = 50;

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
  accentBar: string;
  headerTint: string;
  badgeStyle: string;
  dotActive: string;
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
    accentBar: "bg-primary",
    headerTint: "bg-primary-tint/70",
    badgeStyle: "bg-surface text-primary border-primary/25",
    dotActive: "bg-primary",
    title: "Tout près de chez vous",
    subtitle:
      "Un point d'entrée simple pour retrouver sorties, balades, patrimoine, services de proximité et météo, conçu pour s'étendre à d'autres territoires.",
    highlights: [
      {
        label: "Ancrage local & évolutif",
        detail:
          "Des infos utiles au plus près du terrain, avec une base appelée à s'élargir.",
        icon: "map",
        iconBg: "bg-territoire-tint text-territoire border-territoire/25",
      },
      {
        label: "4 univers au même endroit",
        detail:
          "Naviguez facilement d'une brique à l'autre, sur mobile comme sur ordinateur.",
        icon: "compass",
        iconBg: "bg-primary-tint text-primary border-primary/25",
      },
    ],
  },
  {
    id: 2,
    badge: "Sortir & Balades",
    accentBar: "bg-balades",
    headerTint: "bg-balades-tint/70",
    badgeStyle: "bg-surface text-balades border-balades/30",
    dotActive: "bg-balades",
    title: "Des idées de sorties, à pied ou à vélo",
    subtitle:
      "Consultez l'agenda local ou générez un parcours sur mesure parmi sentiers, sites naturels, patrimoine et tracés GPX.",
    highlights: [
      {
        label: "Agenda & balades sur mesure",
        detail:
          "Événements datés, lieux à explorer et générateur de boucles à pied ou à vélo.",
        icon: "footprints",
        iconBg: "bg-balades-tint text-balades border-balades/25",
      },
      {
        label: "Carte, GPX & itinéraires",
        detail:
          "Visualisez les parcours sur la carte et ouvrez le guidage en un clic.",
        icon: "bike",
        iconBg: "bg-amber-tint text-amber-ink border-amber/35",
      },
    ],
  },
  {
    id: 3,
    badge: "Services & Météo",
    accentBar: "bg-meteo",
    headerTint: "bg-meteo-tint/70",
    badgeStyle: "bg-surface text-meteo border-meteo/30",
    dotActive: "bg-meteo",
    title: "Pratique pour organiser votre journée",
    subtitle:
      "Gardez à portée de main les repères utiles autour de vous et les prévisions météo pour adapter vos sorties.",
    highlights: [
      {
        label: "Services de proximité",
        detail:
          "Retrouvez rapidement les infos et ressources utiles près de chez vous.",
        icon: "calendar",
        iconBg: "bg-agenda-tint text-agenda border-agenda/25",
      },
      {
        label: "Météo locale",
        detail:
          "Anticipez les conditions du jour avant de partir en balade ou en sortie.",
        icon: "cloud",
        iconBg: "bg-meteo-tint text-meteo border-meteo/25",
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
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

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

  useEffect(() => {
    if (!visible) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        handleDismiss();
      } else if (e.key === "ArrowRight") {
        setStep((prev) => Math.min(SLIDES.length - 1, prev + 1));
      } else if (e.key === "ArrowLeft") {
        setStep((prev) => Math.max(0, prev - 1));
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  function handleTouchStart(e: TouchEvent<HTMLDivElement>) {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(e: TouchEvent<HTMLDivElement>) {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (
      Math.abs(deltaX) < SWIPE_THRESHOLD_PX ||
      Math.abs(deltaX) <= Math.abs(deltaY) * 1.2
    ) {
      return;
    }

    if (deltaX < 0) {
      setStep((prev) => Math.min(SLIDES.length - 1, prev + 1));
    } else {
      setStep((prev) => Math.max(0, prev - 1));
    }
  }

  if (!visible) return null;

  const current = SLIDES[step];
  const isLast = step === SLIDES.length - 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-slide-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-3 pb-20 sm:p-4 sm:pb-4 backdrop-blur-[2px]"
    >
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="w-full max-w-xl max-h-[calc(100dvh-6rem)] sm:max-h-[90dvh] flex flex-col rounded-card border border-line bg-surface shadow-card overflow-hidden touch-pan-y select-none sm:select-auto"
      >
        {/* Filet charté supérieur */}
        <div
          className={`h-1.5 w-full shrink-0 transition-colors ${current.accentBar}`}
          aria-hidden
        />

        {/* En-tête charté selon l'univers de la slide */}
        <div
          className={`flex items-center justify-between gap-2.5 border-b border-line px-4 py-3 sm:px-5 sm:py-4 shrink-0 transition-colors ${current.headerTint}`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/logo-toutpres.svg"
              alt="Tout près !"
              className="h-9 w-9 rounded-full bg-surface p-0.5 border border-line object-contain shrink-0"
            />
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-display font-bold border truncate ${current.badgeStyle}`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span>{current.badge}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Ignorer la présentation"
            className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-control bg-surface border border-line text-ink hover:bg-sable transition cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>

        {/* Contenu scrollable si besoin sur très petit écran */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto">
          <div className="space-y-1.5">
            <h2
              id="welcome-slide-title"
              className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-ink leading-snug"
            >
              {current.title}
            </h2>
            <p className="text-small sm:text-body text-ink-soft leading-relaxed">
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
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${item.iconBg}`}
                >
                  <SlideIcon name={item.icon} />
                </div>
                <div className="min-w-0">
                  <p className="text-small font-display font-bold text-ink">
                    {item.label}
                  </p>
                  <p className="text-xs sm:text-small text-ink-soft leading-snug mt-0.5">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* Progression */}
          <div className="flex items-center justify-between gap-3 pt-0.5">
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
                      ? `w-7 ${current.dotActive}`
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
              className="h-4 w-4 rounded border-line accent-primary cursor-pointer shrink-0"
            />
            <span className="text-xs sm:text-small font-medium text-ink">
              Ne plus afficher au prochain lancement
            </span>
          </label>

          {/* Boutons d'action */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <button
              type="button"
              onClick={handleDismiss}
              className="min-h-11 px-3.5 py-2 rounded-control bg-sable hover:bg-line/50 border border-line text-xs sm:text-small font-display font-bold text-ink-soft hover:text-ink transition cursor-pointer"
            >
              Ignorer la présentation
            </button>

            <div className="flex items-center gap-2">
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((prev) => Math.max(0, prev - 1))}
                  className="min-h-11 inline-flex items-center gap-1 px-3.5 py-2 rounded-control bg-surface hover:bg-sable border border-line text-xs sm:text-small font-display font-bold text-ink transition cursor-pointer"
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
                  className="min-h-11 inline-flex items-center gap-1.5 px-4 py-2 rounded-control bg-primary hover:brightness-110 text-white text-xs sm:text-small font-display font-bold shadow-card transition cursor-pointer"
                >
                  <span>Suivant</span>
                  <ChevronRight className="h-4 w-4" aria-hidden />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="min-h-11 inline-flex items-center gap-1.5 px-4 py-2 rounded-control bg-primary hover:brightness-110 text-white text-xs sm:text-small font-display font-bold shadow-card transition cursor-pointer"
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
