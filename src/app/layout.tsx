import type { Metadata } from "next";
import { Nunito, Inter } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-nunito",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://toutpres.org"),
  title: "Tout près ! dans la Somme — Les services utiles de votre quotidien",
  description:
    "Les services utiles de votre quotidien dans la Somme (80), au même endroit.",
};

const focusClass =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${nunito.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-sable pb-24 font-sans text-body text-ink antialiased">
        <header className="bg-gradient-to-b from-[#D4EEE7] to-sable border-b border-line">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-3.5">
            <a
              href="https://toutpres.org/"
              className={`min-h-11 min-w-11 shrink-0 flex items-center justify-center rounded-control ${focusClass}`}
              aria-label="Accueil Tout près ! dans la Somme"
            >
              <img
                src="/logo-toutpres.svg"
                alt="Tout près ! dans la Somme"
                className="w-11 h-11 object-contain"
              />
            </a>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <a
                  href="https://toutpres.org/"
                  className={`inline-block font-display font-extrabold text-ink text-h2 leading-tight tracking-tight hover:text-primary transition rounded-control ${focusClass}`}
                >
                  Tout près !
                </a>
                <span className="px-2.5 py-0.5 rounded-full bg-surface/90 border border-line text-small font-display font-bold text-primary">
                  dans la Somme
                </span>
              </div>
              <p className="text-small text-ink-soft truncate">
                Les services utiles de votre quotidien dans la Somme, au même endroit.
              </p>
            </div>
          </div>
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
                Les services utiles de votre quotidien dans la Somme, au même endroit.
              </p>
            </div>
            <p className="text-small text-ink-soft">© 2026 Tout près ! dans la Somme</p>
          </div>
        </footer>

        <BottomNav active="accueil" />
      </body>
    </html>
  );
}
