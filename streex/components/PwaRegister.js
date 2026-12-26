"use client";

import { useEffect } from "react";

// Enregistre le service worker pour activer l'installation du PWA.
export default function PwaRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Échec silencieux : l'enregistrement n'est pas indispensable au site.
    });
  }, []);

  return null;
}
