"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { whatsappUrl } from "@/lib/site";
import { useContent, useLang } from "./LangProvider";
import { LANG_PREF_KEY } from "./LanguageRedirect";

function LangSwitch({ className = "" }: { className?: string }) {
  const lang = useLang();
  const remember = (l: "es" | "en") => {
    try {
      localStorage.setItem(LANG_PREF_KEY, l);
    } catch {
      // storage unavailable: the link still works
    }
  };
  const item = (l: "es" | "en", href: string, label: string) =>
    lang === l ? (
      <span className="text-white font-semibold" aria-current="true">
        {label}
      </span>
    ) : (
      <a
        href={href}
        hrefLang={l}
        lang={l}
        onClick={() => remember(l)}
        className="text-slate-500 hover:text-white transition-colors"
      >
        {label}
      </a>
    );

  return (
    <div
      className={`flex items-center gap-1.5 text-sm ${className}`}
      aria-label={useContent().nav.switchTo}
    >
      {item("es", "/", "ES")}
      <span className="text-slate-700">/</span>
      {item("en", "/en", "EN")}
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const c = useContent();
  const t = c.nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled || open
          ? "bg-[#07070f]/90 backdrop-blur-md border-b border-slate-800/60"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Logo size="md" />

        <div className="hidden md:flex items-center gap-7">
          {t.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
          <LangSwitch />
          <a
            href={whatsappUrl(c.whatsappDefault)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-green-500 hover:bg-green-400 px-4 py-2 text-sm font-semibold text-white transition-colors"
          >
            {t.whatsapp}
          </a>
        </div>

        <div className="md:hidden flex items-center gap-5">
          <LangSwitch />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="text-slate-300 hover:text-white"
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden px-6 pb-6 flex flex-col gap-4">
          {t.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-base text-slate-300 hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href={whatsappUrl(c.whatsappDefault)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 rounded-xl bg-green-500 hover:bg-green-400 px-4 py-3 text-center text-sm font-semibold text-white"
          >
            {t.whatsapp}
          </a>
        </div>
      )}
    </header>
  );
}
