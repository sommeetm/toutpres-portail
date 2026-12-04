import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://toutpres.org"),
  title: "Tout près ! — Les services utiles de votre quotidien",
  description:
    "Les services utiles de votre quotidien, au même endroit.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="bg-[#07111F]">
      <body className="min-h-screen flex flex-col bg-gradient-to-b from-[#07111F] via-[#091424] to-[#0B1728] text-slate-100 antialiased selection:bg-[#31C6FF]/30 selection:text-white">
        {/* Bandeau supérieur compact avec logo et titre, sans bouton jaune */}
        <header className="bg-gradient-to-r from-[#1E4A5F] via-[#185665] to-[#15606B] border-b border-white/15">
          <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center gap-3.5">
            <a
              href="https://toutpres.org/"
              className="shrink-0 flex items-center"
              aria-label="Accueil Tout près !"
            >
              <img
                src="/logo-toutpres.svg"
                alt="Tout près !"
                className="w-10 h-10 object-contain"
              />
            </a>
            <div className="min-w-0">
              <a
                href="https://toutpres.org/"
                className="block font-black text-white text-base sm:text-lg leading-tight tracking-tight hover:text-[#9BE3FF] transition"
              >
                Tout près !
              </a>
              <p className="text-xs text-slate-100/85 truncate">
                Les services utiles de votre quotidien, au même endroit.
              </p>
            </div>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="bg-[#07111F] border-t border-white/10 text-slate-300 py-8 px-4">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="font-bold text-white text-sm">
                Tout près ! <span className="text-[#31C6FF] font-semibold">• toutpres.org</span>
              </p>
              <p className="text-xs text-slate-300/80 mt-1">
                Les services utiles de votre quotidien, au même endroit.
              </p>
            </div>
            <p className="text-xs text-slate-400">© 2026 Tout près !</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
