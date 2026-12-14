# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build (also runs TypeScript check)
npm run lint     # ESLint
```

## Architecture

One-page marketing website for **MTCDevs**, a digital solutions venture targeting small businesses in Montevideo / Uruguay. All site copy is in Spanish (Uruguayan voseo: "escribinos", "contanos").

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion ·  Lucide React

**Key conventions:**
- All section components live in `src/components/` and are assembled in `src/app/page.tsx`
- Every section component is a `"use client"` component using Framer Motion `useInView` for scroll-triggered entrance animations
- Legal pages (`/privacy`, `/terms`) are in `src/app/privacy/page.tsx` and `src/app/terms/page.tsx`
- Global design tokens (colors, glow effects, grid background, gradient text) are defined as CSS utilities in `src/app/globals.css` — prefer those classes over inline Tailwind for visual effects
- The dark background color is `#07070f`, set in both `globals.css` and `layout.tsx`

**Animation pattern:** Use inline `initial`/`animate`/`transition` props rather than the `variants` + `custom` pattern — the current framer-motion version has strict TypeScript types that reject the `TargetResolver` variant signature.

**Contact:** email and WhatsApp number live in `src/lib/site.ts` (`EMAIL`, `WHATSAPP_NUMBER`, `WHATSAPP_DISPLAY`, `whatsappUrl()`). Change them there only.

**SEO:** metadata and JSON-LD (`ProfessionalService`) in `src/app/layout.tsx`; `src/app/sitemap.ts` and `src/app/robots.ts`.

**Sections order:** Navbar (fixed) → Hero → Problems → Solutions → Portfolio → WhyGoDev → Process → BeforeAfter → LeadMagnet → Faq → Contact → Footer + FloatingWhatsApp (fixed overlay)

**Portfolio section** lists real projects (Esponda, DriveOne). Only describe what each site actually does; never invent results or testimonials.

**Contact form** sends through EmailJS (`@emailjs/browser`). The optional phone field is appended to the `message` param, so the EmailJS template needs no change.
