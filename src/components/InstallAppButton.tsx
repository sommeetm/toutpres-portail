"use client";

import { useEffect, useState } from "react";
import { Check, Smartphone } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function InstallAppButton({ className = "" }: { className?: string }) {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone ===
        true;

    if (isStandalone) {
      setInstalled(true);
      return;
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const onAppInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
      setShowGuide(false);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, []);

  async function handleClick() {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        setInstalled(true);
        setShowGuide(false);
      }
      setDeferredPrompt(null);
      return;
    }

    setShowGuide((prev) => !prev);
  }

  if (installed) {
    return (
      <span
        className={`inline-flex items-center gap-2 min-h-11 px-4 py-2.5 rounded-control bg-surface border border-line text-small font-display font-bold text-ink-soft ${className}`}
      >
        <Check className="w-4 h-4 text-ok shrink-0" aria-hidden />
        <span>Tout près ! installé sur cet appareil</span>
      </span>
    );
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center gap-2 min-h-11 px-4 py-2.5 rounded-control bg-surface hover:bg-primary-tint border border-line text-small font-display font-bold text-ink shadow-card transition cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className}`}
      >
        <Smartphone className="w-4 h-4 text-primary shrink-0" aria-hidden />
        <span>Installer Tout près ! sur votre téléphone</span>
      </button>

      {showGuide && (
        <p className="text-small text-ink-soft bg-surface border border-line rounded-control px-3.5 py-2.5 max-w-md leading-relaxed shadow-card">
          Sur iPhone / Safari : appuyez sur <strong>Partager</strong> puis{" "}
          <strong>Sur l&apos;écran d&apos;accueil</strong>. Sur Android / Chrome :
          ouvrez le menu <strong>⋮</strong> puis{" "}
          <strong>Installer l&apos;application</strong>.
        </p>
      )}
    </div>
  );
}
