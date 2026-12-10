import {
  ArrowUpRight,
  Calendar,
  CloudSun,
  Compass,
  MapPin,
} from "lucide-react";
import { BRIQUES, type BriqueItem } from "@/data/briques";
import { InstallAppButton } from "@/components/InstallAppButton";

const UNIVERS_STYLES: Record<
  BriqueItem["accentColor"],
  {
    tileBg: string;
    border: string;
    iconColor: string;
    badge: string;
    cta: string;
    subLink: string;
  }
> = {
  sea: {
    tileBg: "bg-agenda-tint",
    border: "border-line hover:border-agenda",
    iconColor: "text-agenda",
    badge: "bg-surface text-agenda border-agenda/30",
    cta: "text-agenda hover:underline",
    subLink: "bg-surface text-ink border-line hover:border-agenda",
  },
  lagoon: {
    tileBg: "bg-meteo-tint",
    border: "border-line hover:border-meteo",
    iconColor: "text-meteo",
    badge: "bg-surface text-meteo border-meteo/30",
    cta: "text-meteo hover:underline",
    subLink: "bg-surface text-ink border-line hover:border-meteo",
  },
  marsh: {
    tileBg: "bg-territoire-tint",
    border: "border-line hover:border-territoire",
    iconColor: "text-territoire",
    badge: "bg-surface text-territoire border-territoire/30",
    cta: "text-territoire hover:underline",
    subLink: "bg-surface text-ink border-line hover:border-territoire",
  },
  amber: {
    tileBg: "bg-balades-tint",
    border: "border-line hover:border-balades",
    iconColor: "text-balades",
    badge: "bg-surface text-balades border-balades/30",
    cta: "text-balades hover:underline",
    subLink: "bg-surface text-ink border-line hover:border-balades",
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
    <div className="bg-sable text-ink">
      <div className="max-w-6xl mx-auto px-4 pt-8 pb-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="font-display text-h1 font-extrabold tracking-tight text-ink">
              Bonjour ! Que cherchez-vous aujourd&apos;hui ?
            </h1>
          </div>

          <InstallAppButton />
        </div>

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
                className={`rounded-card border p-6 shadow-card flex flex-col justify-between transition ${
                  style.tileBg
                } ${style.border} ${!isActive ? "opacity-85" : ""}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-[52px] h-[52px] rounded-control bg-surface border border-line flex items-center justify-center shrink-0 ${style.iconColor}`}
                    >
                      <BriqueIcon name={brique.iconName} className="w-6 h-6" />
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-small font-display font-bold border ${style.badge}`}
                    >
                      {statusLabel}
                    </span>
                  </div>

                  <h2 className="font-display text-[19px] leading-snug font-extrabold text-ink mt-4">
                    {brique.title}
                  </h2>

                  <p className="text-[14px] text-ink-soft mt-1.5 line-clamp-1">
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
                              className="min-h-11 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-control border border-line bg-surface/80 text-small font-display font-semibold text-ink-soft opacity-75 cursor-not-allowed select-none"
                            >
                              <span>Territoires voisins</span>
                              <span className="text-[13px] font-normal text-ink-soft">
                                · Bientôt disponible
                              </span>
                            </span>
                          );
                        }

                        return (
                          <a
                            key={`${tile.href}-${idx}`}
                            href={tile.href}
                            className={`min-h-11 inline-flex items-center gap-1 px-3.5 py-2 rounded-control border text-small font-display font-bold transition ${style.subLink} ${focusClass}`}
                          >
                            <span>{tile.label}</span>
                            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden />
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-line flex items-center justify-between">
                  {isActive ? (
                    <a
                      href={brique.href}
                      className={`min-h-11 inline-flex items-center gap-1.5 text-body font-display font-extrabold transition rounded-control ${style.cta} ${focusClass}`}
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
