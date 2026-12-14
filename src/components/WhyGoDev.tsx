"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Users, TrendingUp } from "lucide-react";
import { useContent } from "./LangProvider";

const icons = [Target, Users, TrendingUp];

export default function WhyGoDev() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const t = useContent().why;

  return (
    <section id="why" className="relative py-28 px-6 overflow-hidden">
      <div className="blob w-[450px] h-[450px] bg-violet-700/10 bottom-0 right-0" />

      <div ref={ref} className="relative z-10 max-w-5xl mx-auto">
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
          className="text-3xl md:text-5xl font-bold tracking-tight mb-16 max-w-lg"
        >
          {t.title} <span className="gradient-text">{t.titleAccent}</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.items.map((r, i) => {
            const Icon = icons[i];
            return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.15 + i * 0.12 }}
              className="flex flex-col"
            >
              {/* Icon */}
              <div className="mb-5 flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-500/20">
                <Icon size={24} className="text-indigo-400" />
              </div>

              {/* Number accent */}
              <span className="text-xs font-mono text-slate-600 mb-2">
                0{i + 1}
              </span>

              <h3 className="text-white font-semibold text-xl mb-3">
                {r.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {r.description}
              </p>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
