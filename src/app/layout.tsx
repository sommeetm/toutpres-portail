import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://toutpres.org"),
  title: "Tout près ! — Les services utiles de votre quotidien, au même endroit",
  description:
    "Portail de services pratiques de proximité : agenda des sorties, météo locale et informations utiles dans la Somme, alimentés par les données publiques ouvertes.",
  icons: {
    icon: "/logo-toutpres.svg",
  },
  openGraph: {
    title: "Tout près !",
    description: "Les services utiles de votre quotidien, au même endroit.",
    url: "https://toutpres.org",
    siteName: "Tout près !",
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
            <a href="/" className="flex items-center gap-3.5 group">
              <img
                src="/logo-toutpres.svg"
                alt="Logo Tout près !"
                width={46}
                height={46}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full shadow-sm shrink-0 transition-transform duration-200 group-hover:scale-105"
              />
              <div>
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight block leading-none">
                  Tout près !
                </span>
                <span className="text-xs text-sky-200 block mt-1">
                  Les services utiles de votre quotidien, au même endroit.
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
                Tout près ! <span className="text-sky-300 font-normal">• toutpres.org</span>
              </p>
              <p className="text-sm text-slate-400 mt-1">
                Les services utiles de votre quotidien, au même endroit.
              </p>
              <p className="text-xs text-slate-500 mt-2">
                Services gratuits, sans publicité, alimentés automatiquement à partir de données publiques ouvertes (Open Data).
              </p>
            </div>
            <div className="text-xs text-slate-400 sm:text-right">
              <span>© {new Date().getFullYear()} Tout près !</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
