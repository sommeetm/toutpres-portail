"use client";

import { useEffect, useState } from "react";
import { Check, Smartphone, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "toutpres_install_banner_dismissed";

export function InstallTopBanner() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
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

    const wasDismissed =
      window.sessionStorage.getItem(DISMISS_KEY) === "true";

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      if (!wasDismissed) {
        setVisible(true);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => setExpanded(true));
        });
      }
    };

    const onAppInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
      setExpanded(false);
      setTimeout(() => setVisible(false), 300);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onAppInstalled);

    // Sur iOS/Safari (pas de beforeinstallprompt), on affiche le bandeau déroulant
    const isIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    if (isIos && !wasDismissed) {
      setVisible(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setExpanded(true));
      });
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, []);

  function handleDismiss() {
    setExpanded(false);
    setShowGuide(false);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(DISMISS_KEY, "true");
    }
    setTimeout(() => setVisible(false), 320);
  }

  async function handleInstallClick() {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        setInstalled(true);
        setExpanded(false);
        setShowGuide(false);
        setTimeout(() => setVisible(false), 320);
      }
      setDeferredPrompt(null);
      return;
    }

    setShowGuide((prev) => !prev);
  }

  if (installed || !visible) return null;

  return (
    <div
      role="region"
      aria-label="Installation de l'application Tout près !"
      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
        expanded
          ? "grid-rows-[1fr] opacity-100"
          : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="overflow-hidden">
        <div className="bg-primary-tint/90 border-b border-line text-ink">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 shrink-0 rounded-control bg-surface border border-line flex items-center justify-center text-primary shadow-card">
                <Smartphone className="w-5 h-5" aria-hidden />
              </div>
              <div className="min-w-0">
                <p className="font-display font-extrabold text-small sm:text-body text-ink leading-snug">
                  Installer Tout près ! sur votre téléphone
                </p>
                <p className="text-small text-ink-soft hidden sm:block">
                  Accès direct à l&apos;agenda, la météo, les services et les
                  balades depuis votre écran d&apos;accueil.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleInstallClick}
                className="min-h-10 px-4 py-2 rounded-control bg-primary hover:bg-primary/90 text-white font-display font-bold text-small shadow-card transition cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Installer
              </button>

              <button
                type="button"
                onClick={handleDismiss}
                aria-label="Masquer le bandeau d'installation"
                className="min-h-10 min-w-10 inline-flex items-center justify-center rounded-control bg-surface hover:bg-sable border border-line text-ink-soft hover:text-ink transition cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <X className="w-4 h-4" aria-hidden />
              </button>
            </div>
          </div>

          {showGuide && (
            <div className="max-w-6xl mx-auto px-4 pb-3">
              <div className="bg-surface border border-line rounded-control px-3.5 py-2.5 text-small text-ink-soft leading-relaxed flex items-start gap-2">
                <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden />
                <span>
                  Sur iPhone / Safari : appuyez sur <strong>Partager</strong>{" "}
                  puis <strong>Sur l&apos;écran d&apos;accueil</strong>. Sur
                  Android / Chrome : ouvrez le menu <strong>⋮</strong> puis{" "}
                  <strong>Installer l&apos;application</strong>.
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
