"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Globe, Bot, Cpu, Check, ArrowRight } from "lucide-react";
import { whatsappUrl } from "@/lib/site";

const solutions = [
  {
    icon: Globe,
    title: "Página web para tu negocio",
    forWho: "Comercios, locales de comida, profesionales y servicios.",
    description:
      "Una web propia, rápida y clara, para que quien te busca te encuentre y te escriba.",
    includes: [
      "Diseño a medida, pensado primero para el celular",
      "Botón de WhatsApp, mapa, horarios y datos de contacto",
      "Preparada para aparecer en Google",
      "Opción de catálogo o tienda online",
    ],
    message: "Hola, quiero consultar por una página web para mi negocio.",
    featured: true,
  },
  {
    icon: Bot,
    title: "Chatbot de WhatsApp con IA",
    forWho: "Negocios que reciben muchas consultas repetidas.",
    description:
      "Un asistente que contesta precios, horarios y preguntas frecuentes las 24 horas, y te pasa al cliente cuando hace falta una persona.",
    includes: [
      "Responde con la información de tu negocio",
      "Toma datos de clientes interesados",
      "Te avisa cuando una consulta necesita que la atiendas vos",
    ],
    message: "Hola, quiero consultar por un chatbot de WhatsApp para mi negocio.",
    featured: false,
  },
  {
    icon: Cpu,
    title: "Sistemas y automatizaciones a medida",
    forWho: "Negocios que manejan todo con planillas, papeles o a mano.",
    description:
      "Herramientas internas, reservas, stock o reportes, y conexión entre las herramientas que ya usás.",
    includes: [
      "Sistemas de gestión pensados para cómo trabajás",
      "Automatización de tareas repetitivas",
      "Integraciones entre tus herramientas",
    ],
    message: "Hola, quiero consultar por un sistema o una automatización para mi negocio.",
    featured: false,
  },
];

export default function Solutions() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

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
          Servicios
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold tracking-tight mb-4 max-w-2xl"
        >
          Lo que hacemos <span className="gradient-text">por tu negocio</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-lg mb-16 max-w-xl"
        >
          No hacemos de todo. Nos enfocamos en lo que trae clientes y te ahorra
          tiempo.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {solutions.map((s, i) => (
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
                  Ideal para empezar
                </span>
              )}

              <div className="mb-5 flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                <s.icon size={22} className="text-indigo-400" />
              </div>
              <h3 className="text-white font-semibold text-xl mb-2 pr-20">
                {s.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {s.description}
              </p>
              <p className="text-xs text-slate-500 mb-5">
                <span className="text-slate-300 font-medium">Ideal para: </span>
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

              <a
                href={whatsappUrl(s.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-300 hover:text-white transition-colors"
              >
                Consultar por esto
                <ArrowRight size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
