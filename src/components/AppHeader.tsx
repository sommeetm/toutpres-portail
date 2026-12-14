"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  Bike,
  Calendar,
  CloudSun,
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

const NOTIF_SEEN_KEY = "toutpres_notif_seen_v1";
const OPEN_INTRO_EVENT = "toutpres:open-intro";

const focusClass =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber";

const QUICK_NOTIFS = [
  {
    id: "intro-slides",
    title: "Découvrir Tout près ! en slides",
    detail: "Revoir la présentation des univers, balades, agenda, services et météo.",
    href: "https://toutpres.org/?intro=1",
    isIntroAction: true,
    badge: "Présentation",
    badgeStyle: "bg-primary-tint text-primary border-primary/25",
  },
  {
    id: "weekend",
    title: "Sorties de ce week-end dans la Somme",
    detail: "Réderies, marchés, concerts et visites à proximité.",
    href: "https://sortirdanslasomme.toutpres.org/",
    isIntroAction: false,
    badge: "Agenda",
    badgeStyle: "bg-agenda-tint text-agenda border-amber/40",
  },
  {
    id: "meteo",
    title: "Point météo & conditions locales",
    detail: "Vérifiez le temps et le vent avant de partir en balade.",
    href: "https://toutpres.org/meteo",
    isIntroAction: false,
    badge: "Météo",
    badgeStyle: "bg-meteo-tint text-meteo border-meteo/30",
  },
  {
    id: "idee-balade",
    title: "Nouvelle idée de balade ou patrimoine",
    detail: "Générez un parcours ou un lieu à découvrir en un clic.",
    href: "https://balades.toutpres.org/?generer-idee=1",
    isIntroAction: false,
    badge: "Balades",
    badgeStyle: "bg-balades-tint text-balades border-balades/30",
  },
];

export default function AppHeader({
  active,
  showBackToPortal = false,
  portalHref = "https://toutpres.org/",
}: AppHeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const [query, setQuery] = useState("");
  const [target, setTarget] = useState<"balades" | "agenda">("balades");

  useEffect(() => {
    try {
      const seen = window.localStorage.getItem(NOTIF_SEEN_KEY);
      if (!seen) {
        setHasUnread(true);
      }
    } catch {
      setHasUnread(true);
    }
  }, []);

  useEffect(() => {
    if (!searchOpen && !notifOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setNotifOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, notifOpen]);

  function handleOpenNotif() {
    setSearchOpen(false);
    setNotifOpen(true);
    setHasUnread(false);
    try {
      window.localStorage.setItem(NOTIF_SEEN_KEY, "1");
    } catch {
      // Ignorer si le stockage local est restreint
    }
  }

  function handleOpenSearch() {
    setNotifOpen(false);
    setSearchOpen(true);
  }

  function handleTriggerIntro(href: string) {
    setNotifOpen(false);
    const isPortalRoot =
      window.location.hostname === "toutpres.org" &&
      (window.location.pathname === "/" || window.location.pathname === "");
    if (isPortalRoot) {
      window.dispatchEvent(new CustomEvent(OPEN_INTRO_EVENT));
      return;
    }
    window.location.href = href;
  }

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
        <div className="max-w-6xl mx-auto px-4 py-3.5 sm:py-4 space-y-2.5">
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
                  {active !== "accueil" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/15 border border-white/25 px-2.5 py-0.5 text-[11px] font-display font-bold text-white">
                      <MapPin className="w-3 h-3 text-amber-tint shrink-0" aria-hidden />
                      <span>Somme (80)</span>
                    </span>
                  )}
                </div>
                <p className="text-xs text-white/85 truncate mt-0.5">
                  Sorties, balades, patrimoine, services &amp; météo
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleOpenNotif}
                aria-label="Infos et alertes locales"
                title="Infos et alertes locales"
                className={`relative min-h-11 min-w-11 inline-flex items-center justify-center rounded-control bg-white/15 hover:bg-white/25 border border-white/25 text-white transition cursor-pointer ${focusClass}`}
              >
                <Bell className="w-4 h-4" aria-hidden />
                {hasUnread && (
                  <span
                    aria-hidden
                    className="absolute top-2 right-2 h-2 w-2 rounded-full bg-amber ring-2 ring-primary"
                  />
                )}
              </button>

              <button
                type="button"
                onClick={handleOpenSearch}
                aria-label="Rechercher un lieu, une balade ou un événement"
                title="Recherche rapide"
                className={`min-h-11 min-w-11 inline-flex items-center justify-center rounded-control bg-white/15 hover:bg-white/25 border border-white/25 text-white transition cursor-pointer ${focusClass}`}
              >
                <Search className="w-4 h-4" aria-hidden />
              </button>
            </div>
          </div>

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

      {/* Modale d'infos & alertes locales (Cloche) */}
      {notifOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="local-notif-title"
          className="fixed inset-0 z-50 flex items-start justify-center bg-ink/50 p-4 pt-16 backdrop-blur-[2px]"
          onClick={() => setNotifOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-card border border-line bg-surface p-4 sm:p-5 shadow-card space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h2
                id="local-notif-title"
                className="font-display text-card font-extrabold text-ink flex items-center gap-2"
              >
                <Bell className="w-4 h-4 text-amber shrink-0" aria-hidden />
                <span>À la une tout près</span>
              </h2>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                aria-label="Fermer les infos locales"
                className={`min-h-10 min-w-10 inline-flex items-center justify-center rounded-control bg-sable border border-line text-ink hover:bg-line/50 transition cursor-pointer ${focusClass}`}
              >
                <X className="w-4 h-4" aria-hidden />
              </button>
            </div>

            <ul className="space-y-2.5">
              {QUICK_NOTIFS.map((item) => (
                <li key={item.id}>
                  {item.isIntroAction ? (
                    <button
                      type="button"
                      onClick={() => handleTriggerIntro(item.href)}
                      className={`w-full text-left flex items-start justify-between gap-3 rounded-control border border-line bg-sable p-3 hover:border-primary hover:bg-primary-tint/30 transition cursor-pointer ${focusClass}`}
                    >
                      <div className="min-w-0 space-y-1">
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-display font-bold ${item.badgeStyle}`}
                        >
                          {item.badge}
                        </span>
                        <p className="text-small font-display font-bold text-ink">
                          {item.title}
                        </p>
                        <p className="text-xs text-ink-soft leading-snug">
                          {item.detail}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-primary shrink-0 mt-1"
                        aria-hidden
                      />
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      className={`flex items-start justify-between gap-3 rounded-control border border-line bg-sable p-3 hover:border-primary hover:bg-primary-tint/30 transition ${focusClass}`}
                    >
                      <div className="min-w-0 space-y-1">
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-display font-bold ${item.badgeStyle}`}
                        >
                          {item.badge}
                        </span>
                        <p className="text-small font-display font-bold text-ink">
                          {item.title}
                        </p>
                        <p className="text-xs text-ink-soft leading-snug">
                          {item.detail}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-primary shrink-0 mt-1"
                        aria-hidden
                      />
                    </a>
                  )}
                </li>
              ))}
            </ul>

            <div className="rounded-control border border-line bg-meteo-tint/60 p-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs text-ink">
                <CloudSun className="w-4 h-4 text-meteo shrink-0" aria-hidden />
                <span>
                  Astuce : installez <strong>Tout près !</strong> sur votre écran d&apos;accueil pour un accès direct.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modale de recherche rapide (Loupe) */}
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
