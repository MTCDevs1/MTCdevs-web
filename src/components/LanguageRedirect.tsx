"use client";

import { useEffect } from "react";

export const LANG_PREF_KEY = "mtcdevs-lang";

// En la versión en español: si el navegador está en inglés y la persona no
// eligió idioma antes, la manda a /en. Los buscadores no se redirigen.
export default function LanguageRedirect() {
  useEffect(() => {
    try {
      if (localStorage.getItem(LANG_PREF_KEY)) return;
      if (/bot|crawl|spider|slurp|lighthouse|preview/i.test(navigator.userAgent)) return;
      const first = (navigator.languages?.[0] || navigator.language || "").toLowerCase();
      if (first.startsWith("en")) {
        window.location.replace("/en" + window.location.hash);
      }
    } catch {
      // Sin acceso a localStorage: se queda en español.
    }
  }, []);

  return null;
}
