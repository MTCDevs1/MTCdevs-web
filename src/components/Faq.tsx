"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "¿Cuánto cuesta?",
    a: "Depende de lo que necesites. En la primera charla, que es gratis, vemos qué querés lograr y te pasamos un presupuesto claro antes de empezar.",
  },
  {
    q: "¿Necesito saber de tecnología?",
    a: "No. Nosotros nos encargamos de la parte técnica y te explicamos todo en palabras simples. Vos nos contás cómo funciona tu negocio.",
  },
  {
    q: "¿Qué pasa después de que la web o el chatbot están funcionando?",
    a: "Seguimos disponibles para cambios, ajustes y mejoras. Si tu negocio cambia, la solución puede crecer con él.",
  },
  {
    q: "¿Trabajan solo con empresas grandes?",
    a: "Al contrario. Trabajamos sobre todo con negocios chicos y medianos: comercios, locales de comida, profesionales y emprendimientos.",
  },
  {
    q: "¿Cómo empezamos?",
    a: "Escribinos por WhatsApp o completá el formulario de contacto. Te respondemos en menos de 24 horas para coordinar la primera charla.",
  },
];

export default function Faq() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-28 px-6 overflow-hidden scroll-mt-20">
      <div ref={ref} className="relative z-10 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-4"
        >
          Preguntas frecuentes
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold tracking-tight mb-12"
        >
          Lo que <span className="gradient-text">nos suelen preguntar</span>
        </motion.h2>

        <div className="flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.06 }}
                className="rounded-2xl border border-slate-800/80 bg-white/[0.025]"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-white font-medium">{f.q}</span>
                  <Plus
                    size={18}
                    className={`flex-shrink-0 text-indigo-400 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-slate-400 text-sm leading-relaxed">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
