import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import { InstallTopBanner } from "@/components/InstallTopBanner";

export const metadata: Metadata = {
  metadataBase: new URL("https://toutpres.org"),
  title: "Tout près ! dans la Somme",
  description:
    "Sorties, météo, services et balades dans la Somme, au même endroit.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Tout près !",
  },
  icons: [
    { rel: "icon", url: "/favicon.ico" },
    { rel: "apple-touch-icon", url: "/icon-192.png", sizes: "192x192" },
    { rel: "icon", url: "/icon-192.png", sizes: "192x192" },
    { rel: "icon", url: "/icon-512.png", sizes: "512x512" },
  ],
  openGraph: {
    title: "Tout près ! dans la Somme",
    description:
      "Sorties, météo, services et balades dans la Somme, au même endroit.",
    locale: "fr_FR",
    type: "website",
  },
};

const focusClass =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fr"
      style={
        {
          "--font-nunito": "'Nunito', sans-serif",
          "--font-inter": "'Inter', sans-serif",
        } as CSSProperties
      }
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Nunito:wght@700;800&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-sable pb-24 font-sans text-body text-ink antialiased">
        <InstallTopBanner />

        <header className="bg-gradient-to-br from-primary via-somme-lagoon to-meteo text-white border-b border-primary/30 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-5 sm:py-7">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3.5">
                <a
                  href="https://toutpres.org/"
                  className={`min-h-11 min-w-11 shrink-0 flex items-center justify-center rounded-control bg-white/95 p-1 shadow-sm ${focusClass}`}
                  aria-label="Accueil Tout près ! dans la Somme"
                >
                  <img
                    src="/logo-toutpres.svg"
                    alt="Tout près ! dans la Somme"
                    className="w-9 h-9 object-contain"
                  />
                </a>
                <div className="min-w-0">
                  <a
                    href="https://toutpres.org/"
                    className={`inline-block font-display font-extrabold text-white text-h2 leading-tight tracking-tight hover:text-amber-tint transition rounded-control ${focusClass}`}
                  >
                    Tout près ! dans la Somme
                  </a>
                  <p className="text-small text-white/90 flex items-center gap-1.5">
                    <span className="inline-block w-2 h-2 rounded-full bg-amber shrink-0" />
                    <span>Territoire &amp; Vie pratique • Somme (80)</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="h-1 w-full bg-gradient-to-r from-amber via-amber-tint to-somme-lagoon" />
        </header>

        <main className="flex-1">{children}</main>

        <footer className="bg-surface border-t border-line text-ink-soft py-8 px-4">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="font-display font-bold text-ink text-body">
                Tout près ! dans la Somme{" "}
                <span className="text-primary font-semibold">• toutpres.org</span>
              </p>
              <p className="text-small text-ink-soft mt-1">
                Sorties, météo, services et balades dans la Somme, au même endroit.
              </p>
            </div>
            <p className="text-small text-ink-soft">
              © 2026 Tout près ! dans la Somme
            </p>
          </div>
        </footer>

        <BottomNav active="accueil" />
      </body>
    </html>
  );
}
