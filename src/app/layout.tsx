import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import "./globals.css";
import AppHeader from "@/components/AppHeader";
import BottomNav from "@/components/BottomNav";
import { InstallTopBanner } from "@/components/InstallTopBanner";
import WelcomeSlides from "@/components/WelcomeSlides";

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
      <body className="flex flex-col bg-sable pb-20 font-sans text-body text-ink antialiased">
        <InstallTopBanner />

        <AppHeader active="accueil" />

        <WelcomeSlides />

        <main>{children}</main>

        <BottomNav active="accueil" />
      </body>
    </html>
  );
}
