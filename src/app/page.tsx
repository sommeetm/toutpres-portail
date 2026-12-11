import {
  ArrowUpRight,
  Calendar,
  CloudSun,
  Compass,
  MapPin,
  Sparkles,
} from "lucide-react";
import WelcomeSlides from "@/components/WelcomeSlides";
import { BRIQUES, type BriqueItem } from "@/data/briques";

const UNIVERS_STYLES: Record<
  BriqueItem["accentColor"],
  {
    card: string;
    topBar: string;
    iconBox: string;
    badge: string;
    ctaButton: string;
    subLink: string;
  }
> = {
  sea: {
    card: "bg-surface border-amber/50 hover:border-amber",
    topBar: "bg-gradient-to-r from-amber to-agenda",
    iconBox: "bg-agenda-tint text-amber-ink border-amber/40",
    badge: "bg-amber-tint text-amber-ink border-amber/50",
    ctaButton:
      "bg-amber text-ink hover:brightness-95 border border-amber-ink/20",
    subLink:
      "bg-sable text-ink border-line hover:border-amber hover:bg-amber-tint/50",
  },
  lagoon: {
    card: "bg-surface border-meteo/40 hover:border-meteo",
    topBar: "bg-gradient-to-r from-primary via-meteo to-somme-lagoon",
    iconBox: "bg-meteo-tint text-meteo border-meteo/35",
    badge: "bg-meteo-tint text-meteo border-meteo/40",
    ctaButton: "bg-meteo text-white hover:brightness-95",
    subLink:
      "bg-sable text-ink border-line hover:border-meteo hover:bg-meteo-tint/60",
  },
  marsh: {
    card: "bg-surface border-territoire/40 hover:border-territoire",
    topBar: "bg-gradient-to-r from-territoire to-ok",
    iconBox: "bg-territoire-tint text-territoire border-territoire/35",
    badge: "bg-territoire-tint text-territoire border-territoire/40",
    ctaButton: "bg-territoire text-white hover:brightness-95",
    subLink:
      "bg-sable text-ink border-line hover:border-territoire hover:bg-territoire-tint/60",
  },
  amber: {
    card: "bg-surface border-balades/40 hover:border-balades",
    topBar: "bg-gradient-to-r from-primary via-balades to-meteo",
    iconBox: "bg-balades-tint text-balades border-balades/35",
    badge: "bg-balades-tint text-balades border-balades/40",
    ctaButton: "bg-primary text-white hover:brightness-110",
    subLink:
      "bg-sable text-ink border-line hover:border-balades hover:bg-balades-tint/60",
  },
};

const focusClass =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

function isTerritoiresVoisinsTile(
  tile: NonNullable<BriqueItem["tiles"]>[number]
) {
  const labelNorm = tile.label.trim().toLowerCase();
  const hrefNorm = tile.href.trim().toLowerCase();
  return (
    labelNorm.includes("territoires") ||
    labelNorm.includes("voisins") ||
    hrefNorm.includes("territoire") ||
    hrefNorm.includes("voisin")
  );
}

function BriqueIcon({
  name,
  className,
}: {
  name: BriqueItem["iconName"];
  className?: string;
}) {
  switch (name) {
    case "calendar":
      return <Calendar className={className} aria-hidden />;
    case "cloud":
      return <CloudSun className={className} aria-hidden />;
    case "map":
      return <MapPin className={className} aria-hidden />;
    case "compass":
      return <Compass className={className} aria-hidden />;
  }
}

export default function PortailHomePage() {
  return (
    <div className="min-h-screen bg-sable text-ink">
      <WelcomeSlides />

      {/* Bandeau solaire & littoral en tête d'accueil */}
      <section className="border-b border-line bg-gradient-to-br from-primary via-somme-lagoon to-meteo text-white">
        <div className="max-w-6xl mx-auto px-4 py-7 sm:py-9">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-display font-bold tracking-wide text-amber-tint border border-white/20">
            <Sparkles className="w-3.5 h-3.5 text-amber" aria-hidden />
            <span>Solaire &amp; Littoral · Tout près !</span>
          </div>

          <h1 className="font-display text-2xl sm:text-h1 font-extrabold tracking-tight text-white mt-3">
            Bonjour ! Que cherchez-vous aujourd&apos;hui ?
          </h1>
          <p className="text-sm sm:text-body text-white/90 mt-1.5 max-w-2xl">
            Sorties, balades, patrimoine, services de proximité et météo réunis dans une interface claire et vivante.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 pt-6 pb-12 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {BRIQUES.map((brique) => {
            const style = UNIVERS_STYLES[brique.accentColor];
            const isActive = brique.status === "active";
            const statusLabel = isActive
              ? brique.badge || "Disponible"
              : "Bientôt disponible";

            return (
              <article
                key={brique.id}
                className={`rounded-card border overflow-hidden shadow-card flex flex-col justify-between transition ${
                  style.card
                } ${!isActive ? "opacity-80" : ""}`}
              >
                <div>
                  {/* Liseré coloré franc en haut de carte */}
                  <div className={`h-1.5 w-full ${style.topBar}`} />

                  <div className="p-6 pb-0">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`w-[52px] h-[52px] rounded-control border flex items-center justify-center shrink-0 ${style.iconBox}`}
                      >
                        <BriqueIcon name={brique.iconName} className="w-6 h-6" />
                      </div>

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-display font-bold border ${style.badge}`}
                      >
                        {statusLabel}
                      </span>
                    </div>

                    <h2 className="font-display text-[19px] leading-snug font-extrabold text-ink mt-4">
                      {brique.title}
                    </h2>

                    <p className="text-[14px] text-ink-soft mt-1.5 line-clamp-2">
                      {brique.description}
                    </p>

                    {isActive && brique.tiles && brique.tiles.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {brique.tiles.map((tile, idx) => {
                          if (isTerritoiresVoisinsTile(tile)) {
                            return (
                              <span
                                key={`${tile.href}-${idx}`}
                                aria-disabled="true"
                                className="min-h-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-control border border-line bg-sable/70 text-xs font-display font-semibold text-ink-soft opacity-75 cursor-not-allowed select-none"
                              >
                                <span>Territoires voisins</span>
                                <span>· Bientôt</span>
                              </span>
                            );
                          }

                          return (
                            <a
                              key={`${tile.href}-${idx}`}
                              href={tile.href}
                              className={`min-h-10 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-control border text-xs sm:text-small font-display font-bold transition ${style.subLink} ${focusClass}`}
                            >
                              <span>{tile.label}</span>
                              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden />
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mx-6 mt-5 mb-6 pt-4 border-t border-line flex items-center justify-between">
                  {isActive ? (
                    <a
                      href={brique.href}
                      className={`min-h-11 inline-flex items-center gap-2 px-4 py-2 rounded-control text-small font-display font-extrabold shadow-sm transition ${style.ctaButton} ${focusClass}`}
                    >
                      <span>Ouvrir</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden />
                    </a>
                  ) : (
                    <span className="text-small font-display font-bold text-ink-soft">
                      Bientôt disponible
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
