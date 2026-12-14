import type { Metadata } from "next";

// hreflang: le dice a Google cuál es la versión en español y cuál en inglés.
export function languageAlternates(esPath: string, enPath: string, canonical: string): Metadata["alternates"] {
  return {
    canonical,
    languages: { es: esPath, en: enPath, "x-default": esPath },
  };
}
