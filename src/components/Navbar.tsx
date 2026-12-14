"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { WHATSAPP_DEFAULT_TEXT, whatsappUrl } from "@/lib/site";

const links = [
  { href: "#solutions", label: "Servicios" },
  { href: "#portfolio", label: "Trabajos" },
  { href: "#process", label: "Cómo trabajamos" },
  { href: "#faq", label: "Preguntas" },
  { href: "#contact", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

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
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href={whatsappUrl(WHATSAPP_DEFAULT_TEXT)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-green-500 hover:bg-green-400 px-4 py-2 text-sm font-semibold text-white transition-colors"
          >
            Escribinos por WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden text-slate-300 hover:text-white"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden px-6 pb-6 flex flex-col gap-4">
          {links.map((l) => (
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
            href={whatsappUrl(WHATSAPP_DEFAULT_TEXT)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 rounded-xl bg-green-500 hover:bg-green-400 px-4 py-3 text-center text-sm font-semibold text-white"
          >
            Escribinos por WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
