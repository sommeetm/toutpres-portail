import type { Metadata } from "next";
import { Compass } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://toutpres.org"),
  title: "Tout près — Les outils utiles de votre quotidien, au même endroit",
  description:
    "Portail de services pratiques de proximité : agenda des sorties, météo locale et informations utiles dans la Somme, alimentés par les données publiques ouvertes.",
  openGraph: {
    title: "Tout près",
    description: "Les outils utiles de votre quotidien, au même endroit.",
    url: "https://toutpres.org",
    siteName: "Tout près",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen flex flex-col bg-somme-sand text-slate-800 antialiased">
        <header className="bg-somme-sea text-white shadow-md sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <a href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                <Compass className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight block leading-none">
                  Tout près
                </span>
                <span className="text-xs text-sky-200 block mt-1">
                  Les outils utiles de votre quotidien, au même endroit.
                </span>
              </div>
            </a>

            <nav className="flex items-center gap-3 text-sm font-medium">
              <a
                href="https://sortirdanslasomme.toutpres.org/"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold transition shadow-2xs"
              >
                Sortir dans la Somme →
              </a>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="bg-slate-900 text-slate-300 mt-16 py-10 px-4">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div>
              <p className="font-bold text-white text-base">
                Tout près <span className="text-sky-300 font-normal">• toutpres.org</span>
              </p>
              <p className="text-sm text-slate-400 mt-1">
                Les outils utiles de votre quotidien, au même endroit.
              </p>
              <p className="text-xs text-slate-500 mt-2">
                Services gratuits, sans publicité, alimentés automatiquement à partir de données publiques ouvertes (Open Data).
              </p>
            </div>
            <div className="text-xs text-slate-400 sm:text-right">
              <span>© {new Date().getFullYear()} Tout près</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
