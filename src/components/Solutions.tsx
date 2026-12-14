"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Globe, Bot, Cpu, Check, ArrowRight } from "lucide-react";
import { whatsappUrl } from "@/lib/site";
import { useContent } from "./LangProvider";

const icons = [Globe, Bot, Cpu];

export default function Solutions() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const t = useContent().solutions;

  return (
    <section id="solutions" className="relative py-28 px-6 overflow-hidden scroll-mt-20">
      <div className="blob w-[500px] h-[500px] bg-indigo-700/10 top-1/2 -translate-y-1/2 left-[-100px]" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-4"
        >
          {t.label}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold tracking-tight mb-4 max-w-2xl"
        >
          {t.title} <span className="gradient-text">{t.titleAccent}</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-lg mb-16 max-w-xl"
        >
          {t.subtitle}
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {t.items.map((s, i) => {
            const Icon = icons[i];
            return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 35 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.1 }}
              className={`group relative flex flex-col rounded-2xl border p-7 transition-all duration-300 overflow-hidden ${
                s.featured
                  ? "border-indigo-500/50 bg-indigo-500/[0.06] glow-violet"
                  : "border-slate-800/80 bg-white/[0.025] hover:border-indigo-500/40 hover:bg-white/[0.045]"
              }`}
            >
              {s.featured && (
                <span className="absolute top-5 right-5 rounded-full bg-indigo-500/20 border border-indigo-500/40 px-3 py-1 text-[11px] font-semibold text-indigo-200">
                  {t.featuredBadge}
                </span>
              )}

              <div className="mb-5 flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                <Icon size={22} className="text-indigo-400" />
              </div>
              <h3 className="text-white font-semibold text-xl mb-2 pr-20">
                {s.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {s.description}
              </p>
              <p className="text-xs text-slate-500 mb-5">
                <span className="text-slate-300 font-medium">{t.idealFor}</span>
                {s.forWho}
              </p>

              <ul className="flex flex-col gap-2.5 mb-7">
                {s.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Check size={15} className="text-indigo-400 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto mb-6 rounded-xl border border-slate-800/80 bg-white/[0.03] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-indigo-300 mb-1.5">
                  {t.launchBadge}
                </p>
                <p className="text-white">
                  {s.pricePrefix && (
                    <span className="text-sm text-slate-400 mr-1.5">{s.pricePrefix}</span>
                  )}
                  <span className="text-2xl font-bold">{s.price}</span>
                  {s.priceMonthly && (
                    <span className="text-sm text-slate-300 ml-1.5">
                      {s.priceMonthly} {t.monthly}
                    </span>
                  )}
                </p>
                <p className="text-xs text-slate-500 mt-1.5">{s.priceNote}</p>
              </div>

              <a
                href={whatsappUrl(s.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-300 hover:text-white transition-colors"
              >
                {t.cta}
                <ArrowRight size={14} />
              </a>
            </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-slate-500 text-sm mt-8 text-center"
        >
          {t.pricesNote}
        </motion.p>
      </div>
    </section>
  );
}
