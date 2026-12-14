"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { whatsappUrl } from "@/lib/site";
import { useContent } from "./LangProvider";

const anim = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.65, ease: "easeOut" as const },
});

export default function Hero() {
  const c = useContent();
  const t = c.hero;
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col overflow-hidden grid-bg"
    >
      {/* Blobs */}
      <div className="blob w-[600px] h-[600px] bg-indigo-600/20 top-[-100px] left-[-100px]" />
      <div className="blob w-[500px] h-[500px] bg-violet-600/15 top-[200px] right-[-150px]" />
      <div className="blob w-[300px] h-[300px] bg-blue-600/10 bottom-[50px] left-[30%]" />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center text-center px-6 pt-28 pb-20">
        {/* Pill badge */}
        <motion.div
          {...anim(0)}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs text-indigo-300 backdrop-blur-sm"
        >
          <MapPin size={12} className="text-indigo-400" />
          {t.badge}
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...anim(0.12)}
          className="max-w-4xl text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight text-glow"
        >
          {t.title}{" "}
          <span className="gradient-text">{t.titleAccent}</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          {...anim(0.24)}
          className="mt-6 max-w-2xl text-lg md:text-xl text-slate-400 leading-relaxed"
        >
          {t.subtitle}
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...anim(0.36)}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href={whatsappUrl(c.whatsappDefault)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-xl bg-green-500 hover:bg-green-400 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 shadow-lg shadow-green-500/25 hover:scale-105"
          >
            {t.primary}
            <ArrowRight
              size={15}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </a>
          <a
            href="#portfolio"
            className="flex items-center gap-2 rounded-xl border border-slate-700 hover:border-indigo-500/50 bg-transparent px-7 py-3.5 text-sm font-medium text-slate-300 hover:text-white transition-all duration-200 hover:bg-white/5"
          >
            {t.secondary}
          </a>
        </motion.div>

        {/* Microcopy */}
        <motion.p {...anim(0.48)} className="mt-4 text-xs text-slate-500">
          {t.micro}
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            className="w-px h-12 bg-gradient-to-b from-indigo-500/50 to-transparent"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
