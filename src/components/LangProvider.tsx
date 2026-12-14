"use client";

import { createContext, useContext, type ReactNode } from "react";
import { content, type Content, type Lang } from "@/lib/content";

const LangContext = createContext<Lang>("es");

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang(): Lang {
  return useContext(LangContext);
}

export function useContent(): Content {
  return content[useContext(LangContext)];
}
