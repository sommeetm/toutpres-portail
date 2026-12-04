import {
  Calendar,
  CloudSun,
  MapPin,
  Compass,
  ArrowUpRight,
  Database,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { BRIQUES, BriqueItem } from "@/data/briques";

function BriqueIcon({ name }: { name: BriqueItem["iconName"] }) {
  switch (name) {
    case "calendar":
      return <Calendar className="w-6 h-6" />;
    case "cloud":
      return <CloudSun className="w-6 h-6" />;
    case "map":
      return <MapPin className="w-6 h-6" />;
    case "compass":
      return <Compass className="w-6 h-6" />;
  }
}

function getAccentClasses(color: BriqueItem["accentColor"], active: boolean) {
  if (!active) {
    return "bg-slate-100 text-slate-500 border-slate-200";
  }
  switch (color) {
    case "sea":
      return "bg-sky-50 text-somme-sea border-sky-200";
    case "marsh":
      return "bg-emerald-50 text-somme-marsh border-emerald-200";
    case "lagoon":
      return "bg-cyan-50 text-somme-lagoon border-cyan-200";
    case "amber":
      return "bg-amber-50 text-amber-700 border-amber-200";
  }
}

export default function HomePage() {
  return (
    <div className="bg-gradient-to-b from-sky-100/50 via-[#FBF7EE] to-[#F6F3EC]">
      <section className="max-w-6xl mx-auto px-4 pt-10 pb-8 sm:pt-14 sm:pb-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-somme-pebble text-xs font-semibold text-somme-sea shadow-2xs mb-4">
            <MapPin className="w-3.5 h-3.5 text-amber-600" />
            Édition territoriale • Département de la Somme
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Les services utiles de votre quotidien,{" "}
            <span className="text-somme-sea">au même endroit.</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            <strong>Tout près !</strong> rassemble des services pratiques de proximité, gratuits et
            sans publicité, conçus pour faciliter vos sorties, vos déplacements et votre vie
            locale à partir de données publiques ouvertes.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-12">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Les services du portail
          </h2>
          <span className="text-xs text-slate-500">
            {BRIQUES.filter((b) => b.status === "active").length} service actif •{" "}
            {BRIQUES.filter((b) => b.status === "bientot").length} en développement
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BRIQUES.map((brique) => {
            const isActive = brique.status === "active";

            return (
              <article
                key={brique.id}
                className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition ${
                  isActive
                    ? "bg-white border-somme-pebble shadow-xs hover:shadow-md hover:border-sky-300"
                    : "bg-[#FAF6EE]/80 border-somme-pebble/80 opacity-85"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${getAccentClasses(
                        brique.accentColor,
                        isActive
                      )}`}
                    >
                      <BriqueIcon name={brique.iconName} />
                    </div>

                    {brique.badge && (
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full ${
                          isActive
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-200/80 text-slate-600"
                        }`}
                      >
                        {brique.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-5">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {brique.subtitle}
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">
                      {brique.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {brique.description}
                    </p>
                  </div>

                  {isActive && brique.tiles && brique.tiles.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-somme-pebble/70">
                      <span className="text-xs font-semibold text-slate-500 block mb-2.5">
                        Accès directs :
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {brique.tiles.map((tile) => (
                          <a
                            key={tile.href}
                            href={tile.href}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-somme-sea bg-[#FAF6EE] hover:bg-sky-50 border border-somme-pebble hover:border-sky-200 px-3 py-1.5 rounded-xl transition"
                          >
                            {tile.label}
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4">
                  {isActive ? (
                    <a
                      href={brique.href}
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-somme-sea hover:bg-somme-lagoon text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition shadow-2xs"
                    >
                      Ouvrir le service
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center text-xs font-medium text-slate-500">
                      Alimentation automatisée Open Data en cours d&apos;intégration
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-8">
        <div className="bg-white rounded-2xl border border-somme-pebble p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-sky-50 text-somme-sea shrink-0">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Données ouvertes (Open Data)</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Les informations sont issues de sources publiques officielles et actualisées
                automatiquement.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 text-somme-marsh shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Sans publicité ni pistage</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Une navigation rapide, claire et respectueuse de votre vie privée sur ordinateur
                comme sur mobile.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Pensé pour le terrain</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Des services concrets conçus pour répondre en quelques secondes aux besoins du
                quotidien local.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
