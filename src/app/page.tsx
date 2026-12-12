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
    iconBox: string;
    ctaButton: string;
  }
> = {
  sea: {
    card: "bg-agenda-tint/70 border-amber/50 hover:border-amber",
    iconBox: "bg-amber text-white border-amber-ink/15",
    ctaButton: "bg-amber text-white hover:brightness-95",
  },
  lagoon: {
    card: "bg-meteo-tint/75 border-meteo/40 hover:border-meteo",
    iconBox: "bg-meteo text-white border-meteo/20",
    ctaButton: "bg-meteo text-white hover:brightness-95",
  },
  marsh: {
    card: "bg-territoire-tint/75 border-territoire/40 hover:border-territoire",
    iconBox: "bg-territoire text-white border-territoire/20",
    ctaButton: "bg-territoire text-white hover:brightness-95",
  },
  amber: {
    card: "bg-balades-tint/75 border-balades/40 hover:border-balades",
    iconBox: "bg-balades text-white border-balades/20",
    ctaButton: "bg-balades text-white hover:brightness-95",
  },
};

const focusClass =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const BALADES_IDEA_HREF = "https://balades.toutpres.org/?generer-idee=1";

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
  const briqueHrefs = new Set(
    BRIQUES.map((b) => b.href.replace(/\/+$/, "").toLowerCase())
  );

  const quickTiles = BRIQUES.flatMap((brique) =>
    brique.status === "active" && brique.tiles
      ? brique.tiles.filter((tile) => {
          const l = tile.label.trim().toLowerCase();
          const h = tile.href.replace(/\/+$/, "").trim().toLowerCase();
          if (
            l.includes("territoires") ||
            l.includes("voisins") ||
            h.includes("territoire") ||
            h.includes("voisin")
          ) {
            return false;
          }
          if (briqueHrefs.has(h)) {
            return false;
          }
          if (
            l.includes("bulletin somme") ||
            l === "somme (80)" ||
            l === "somme 80"
          ) {
            return false;
          }
          return true;
        })
      : []
  );

  return (
    <div className="bg-sable text-ink">
      <WelcomeSlides />

      <div className="max-w-6xl mx-auto px-4 pt-3.5 pb-4 space-y-3.5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {BRIQUES.map((brique) => {
            const style = UNIVERS_STYLES[brique.accentColor];
            const isActive = brique.status === "active";

            return (
              <article
                key={brique.id}
                className={`rounded-card border p-3.5 sm:p-5 shadow-card flex flex-col justify-between transition ${
                  style.card
                } ${!isActive ? "opacity-75" : ""}`}
              >
                <div>
                  <div
                    className={`w-10 h-10 rounded-control border flex items-center justify-center shrink-0 shadow-xs ${style.iconBox}`}
                  >
                    <BriqueIcon name={brique.iconName} className="w-5 h-5" />
                  </div>

                  <h2 className="font-display text-[15px] sm:text-[17px] leading-snug font-extrabold text-ink mt-2.5">
                    {brique.title}
                  </h2>
                </div>

                <div className="mt-3">
                  {isActive ? (
                    <a
                      href={brique.href}
                      className={`w-full min-h-9 inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-control text-xs font-display font-extrabold shadow-xs transition ${style.ctaButton} ${focusClass}`}
                    >
                      <span>Ouvrir</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden />
                    </a>
                  ) : (
                    <span className="block text-center text-xs font-display font-bold text-ink-soft py-1.5">
                      Bientôt disponible
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <section className="rounded-card border border-line bg-surface p-3.5 sm:p-4 shadow-card">
          <p className="text-[11px] font-display font-extrabold uppercase tracking-wider text-ink-soft mb-2.5">
            Accès rapides
          </p>
          <div className="flex flex-wrap gap-2">
            {quickTiles.map((tile, idx) => (
              <a
                key={`${tile.href}-${idx}`}
                href={tile.href}
                className={`min-h-8 inline-flex items-center gap-1 px-3 py-1 rounded-full border border-line bg-sable text-xs font-display font-bold text-ink hover:border-primary hover:bg-primary-tint/50 transition ${focusClass}`}
              >
                <span>{tile.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-primary" aria-hidden />
              </a>
            ))}

            <a
              href={BALADES_IDEA_HREF}
              className={`min-h-8 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-balades/40 bg-balades-tint/60 text-xs font-display font-bold text-ink hover:border-balades hover:bg-balades-tint transition ${focusClass}`}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0 text-balades" aria-hidden />
              <span>Générer une idée de balade</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
