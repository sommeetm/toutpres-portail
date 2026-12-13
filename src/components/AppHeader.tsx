"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Bike,
  Calendar,
  CloudSun,
  Compass,
  Home,
  MapPin,
  Search,
  Sparkles,
  X,
} from "lucide-react";

type ActiveNavKey = "accueil" | "services" | "balades" | "agenda" | "meteo";

interface AppHeaderProps {
  active?: ActiveNavKey;
  showBackToPortal?: boolean;
  portalHref?: string;
}

const focusClass =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber";

const UNIVERSE_PILLS: {
  key: ActiveNavKey;
  label: string;
  href: string;
  icon: "home" | "calendar" | "cloud" | "compass" | "map";
}[] = [
  { key: "accueil", label: "Accueil", href: "https://toutpres.org/", icon: "home" },
  {
    key: "agenda",
    label: "Agenda",
    href: "https://sortirdanslasomme.toutpres.org/",
    icon: "calendar",
  },
  {
    key: "meteo",
    label: "Météo",
    href: "https://toutpres.org/meteo",
    icon: "cloud",
  },
  {
    key: "balades",
    label: "Balades",
    href: "https://balades.toutpres.org/",
    icon: "compass",
  },
  {
    key: "services",
    label: "Services",
    href: "https://toutpres.org/services",
    icon: "map",
  },
];

function PillIcon({ name }: { name: "home" | "calendar" | "cloud" | "compass" | "map" }) {
  switch (name) {
    case "home":
      return <Home className="w-3.5 h-3.5 shrink-0" aria-hidden />;
    case "calendar":
      return <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden />;
    case "cloud":
      return <CloudSun className="w-3.5 h-3.5 shrink-0" aria-hidden />;
    case "compass":
      return <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden />;
    case "map":
      return <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden />;
  }
}

export default function AppHeader({
  active = "accueil",
  showBackToPortal = false,
  portalHref = "https://toutpres.org/",
}: AppHeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [target, setTarget] = useState<"balades" | "agenda">("balades");

  useEffect(() => {
    if (!searchOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setSearchOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);

  function handleSearchSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    const base =
      target === "balades"
        ? "https://balades.toutpres.org/"
        : "https://sortirdanslasomme.toutpres.org/";
    const url = trimmed
      ? `${base}?q=${encodeURIComponent(trimmed)}`
      : base;
    setSearchOpen(false);
    window.location.href = url;
  }

  return (
    <>
      <header className="bg-gradient-to-br from-primary via-somme-lagoon to-meteo text-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 pt-3.5 pb-3 sm:py-4 space-y-3">
          {/* Ligne haute : identité, territoire et loupe de recherche globale */}
          <div className="flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-3 min-w-0">
              <a
                href={portalHref}
                className={`min-h-11 min-w-11 shrink-0 flex items-center justify-center rounded-full bg-surface p-0.5 shadow-xs ${focusClass}`}
                aria-label="Accueil Tout près ! dans la Somme"
              >
                <img
                  src="/logo-toutpres.svg"
                  alt="Tout près !"
                  className="w-10 h-10 rounded-full object-cover"
                />
              </a>

              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <a
                    href={portalHref}
                    className={`font-display font-extrabold text-white text-lg sm:text-xl leading-tight tracking-tight hover:text-amber-tint transition rounded-control ${focusClass}`}
                  >
                    Tout près !
                  </a>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 border border-white/25 px-2.5 py-0.5 text-[11px] font-display font-bold text-white">
                    <MapPin className="w-3 h-3 text-amber-tint shrink-0" aria-hidden />
                    <span>Somme (80)</span>
                  </span>
                </div>
                <p className="text-xs text-white/85 truncate mt-0.5">
                  Sorties, balades, patrimoine, services &amp; météo
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Rechercher un lieu, une balade ou un événement"
                title="Recherche rapide"
                className={`min-h-11 min-w-11 inline-flex items-center justify-center rounded-control bg-white/15 hover:bg-white/25 border border-white/25 text-white transition cursor-pointer ${focusClass}`}
              >
                <Search className="w-4 h-4" aria-hidden />
              </button>
            </div>
          </div>

          {/* Barre de pilules d'univers */}
          <nav
            aria-label="Univers du portail"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar"
          >
            {UNIVERSE_PILLS.map((pill) => {
              const isCurrent = active === pill.key;
              return (
                <a
                  key={pill.key}
                  href={pill.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`min-h-9 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-display font-bold whitespace-nowrap transition ${focusClass} ${
                    isCurrent
                      ? "bg-surface text-primary shadow-xs"
                      : "bg-white/12 text-white hover:bg-white/20 border border-white/15"
                  }`}
                >
                  <PillIcon name={pill.icon} />
                  <span>{pill.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Sous-bandeau optionnel pour les pages secondaires */}
          {showBackToPortal && (
            <div className="pt-0.5 flex items-center justify-between gap-2 flex-wrap">
              <a
                href={portalHref}
                className={`inline-flex items-center gap-1.5 rounded-full bg-surface text-ink px-3.5 py-1.5 text-xs font-display font-bold shadow-xs hover:bg-sable transition ${focusClass}`}
              >
                <ArrowLeft className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden />
                <span>Retour au portail</span>
              </a>
            </div>
          )}
        </div>
        <div className="h-1 w-full bg-gradient-to-r from-amber via-amber-tint to-somme-lagoon" />
      </header>

      {/* Modale de recherche rapide déclenchée par la loupe */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="global-search-title"
          className="fixed inset-0 z-50 flex items-start justify-center bg-ink/50 p-4 pt-16 backdrop-blur-[2px]"
          onClick={() => setSearchOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-card border border-line bg-surface p-4 sm:p-5 shadow-card space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h2
                id="global-search-title"
                className="font-display text-card font-extrabold text-ink flex items-center gap-2"
              >
                <Search className="w-4 h-4 text-primary shrink-0" aria-hidden />
                <span>Recherche rapide sur Tout près !</span>
              </h2>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Fermer la recherche"
                className={`min-h-10 min-w-10 inline-flex items-center justify-center rounded-control bg-sable border border-line text-ink hover:bg-line/50 transition cursor-pointer ${focusClass}`}
              >
                <X className="w-4 h-4" aria-hidden />
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="space-y-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setTarget("balades")}
                  className={`min-h-10 flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-control text-xs font-display font-bold border transition cursor-pointer ${
                    target === "balades"
                      ? "bg-balades-tint text-balades border-balades"
                      : "bg-sable text-ink-soft border-line"
                  }`}
                >
                  <Bike className="w-3.5 h-3.5 shrink-0" aria-hidden />
                  <span>Balades &amp; lieux</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTarget("agenda")}
                  className={`min-h-10 flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-control text-xs font-display font-bold border transition cursor-pointer ${
                    target === "agenda"
                      ? "bg-agenda-tint text-agenda border-amber"
                      : "bg-sable text-ink-soft border-line"
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden />
                  <span>Agenda &amp; sorties</span>
                </button>
              </div>

              <div className="flex gap-2">
                <input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ex. : Saint-Valery, marais, réderie, voie verte..."
                  className={`min-h-11 flex-1 min-w-0 px-3.5 py-2 rounded-control bg-sable border border-line text-small text-ink focus:border-primary ${focusClass}`}
                />
                <button
                  type="submit"
                  className={`min-h-11 px-4 py-2 rounded-control bg-primary text-white text-xs sm:text-small font-display font-bold hover:brightness-110 transition cursor-pointer shrink-0 ${focusClass}`}
                >
                  Rechercher
                </button>
              </div>
            </form>

            <div className="pt-1 flex flex-wrap gap-2">
              <a
                href="https://balades.toutpres.org/?generer-idee=1"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-balades-tint/70 border border-balades/30 text-xs font-display font-bold text-ink hover:bg-balades-tint transition ${focusClass}`}
              >
                <Sparkles className="w-3.5 h-3.5 text-balades shrink-0" aria-hidden />
                <span>Générer une idée de balade</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
