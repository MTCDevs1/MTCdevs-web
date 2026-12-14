# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build (also runs TypeScript check)
npm run lint     # ESLint
```

## Architecture

One-page marketing website for **MTCDevs**, a digital solutions venture targeting small businesses in Montevideo / Uruguay. The site is bilingual: Spanish at `/` (default, Uruguayan voseo: "escribinos", "contanos") and English at `/en` for international clients.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion ·  Lucide React

**Key conventions:**
- All section components live in `src/components/` and are assembled in `src/components/HomePage.tsx`
- **All text lives in `src/lib/content.ts`** (`content.es` / `content.en`, same shape, lists in the same order). Components read it with `useContent()` from `LangProvider`. Never hard-code copy in a component; change both languages together.
- Two root layouts via route groups: `src/app/(es)/` (html lang=es, pages `/`, `/privacy`, `/terms`) and `src/app/(en)/en/` (lang=en, pages `/en`, `/en/privacy`, `/en/terms`). Shared html/body + JSON-LD in `src/components/RootShell.tsx`.
- Language: ES/EN switch in the Navbar stores the choice in localStorage (`mtcdevs-lang`). `LanguageRedirect` on `/` sends visitors whose browser's first language is English to `/en` unless they chose a language before. hreflang alternates come from `src/lib/seo.ts`.
- Every section component is a `"use client"` component using Framer Motion `useInView` for scroll-triggered entrance animations
- Legal pages render `src/components/LegalPage.tsx` from `content.privacyPage` / `content.termsPage`
- Global design tokens (colors, glow effects, grid background, gradient text) are defined as CSS utilities in `src/app/globals.css` — prefer those classes over inline Tailwind for visual effects
- The dark background color is `#07070f`, set in both `globals.css` and `RootShell.tsx`

**Animation pattern:** Use inline `initial`/`animate`/`transition` props rather than the `variants` + `custom` pattern — the current framer-motion version has strict TypeScript types that reject the `TargetResolver` variant signature.

**Contact:** email and WhatsApp number live in `src/lib/site.ts` (`EMAIL`, `WHATSAPP_NUMBER`, `WHATSAPP_DISPLAY`, `whatsappUrl()`). Change them there only.

**SEO:** metadata in `src/app/(es)/layout.tsx` and `src/app/(en)/layout.tsx`, JSON-LD (`ProfessionalService`) in `RootShell.tsx`; `src/app/sitemap.ts` and `src/app/robots.ts`.

**Sections order:** Navbar (fixed) → Hero → Problems → Solutions → Portfolio → WhyGoDev → Process → BeforeAfter → LeadMagnet → Faq → Contact → Footer + FloatingWhatsApp (fixed overlay)

**Portfolio section** lists real projects (Esponda, DriveOne). Only describe what each site actually does; never invent results or testimonials.

**Contact form** sends through EmailJS (`@emailjs/browser`). The optional phone field is appended to the `message` param, so the EmailJS template needs no change.
