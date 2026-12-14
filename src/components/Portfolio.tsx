"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";

const projects = [
  {
    title: "Panadería y Confitería Esponda",
    kind: "Página web institucional · Montevideo",
    description:
      "Sitio para una panadería tradicional del barrio Millán, pensado para que los vecinos la encuentren y sepan cuándo y dónde ir.",
    features: [
      "Historia y presentación del local",
      "Horarios de atención",
      "Dirección, teléfono y mapa de Google",
    ],
    tags: ["Página web", "Comercio local"],
    image: "/esponda-preview.png",
    url: "https://esponda-panaderia-y-confiteria.vercel.app/",
  },
  {
    title: "DriveOne Motors",
    kind: "Plataforma web para automotora",
    description:
      "Plataforma para la venta de autos usados, con catálogo y reserva de visitas online sin llamadas ni esperas.",
    features: [
      "Catálogo con precio, kilometraje y ficha de cada auto",
      "Reserva de visitas online, con o sin cuenta",
      "Registro e ingreso de usuarios",
    ],
    tags: ["Aplicación web", "Catálogo", "Reservas"],
    image: "/driveone-preview.png",
    url: "https://driveone-three.vercel.app/",
  },
];

export default function Portfolio() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="portfolio" className="relative py-28 px-6 overflow-hidden scroll-mt-20">
      <div ref={ref} className="relative z-10 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-4"
        >
          Trabajos realizados
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold tracking-tight mb-5"
        >
          Proyectos que ya están{" "}
          <span className="gradient-text">funcionando</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-slate-400 text-lg max-w-xl"
        >
          Entrá a cada sitio y miralo funcionando, en la compu o en el celular.
        </motion.p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              whileHover={{ y: -6, boxShadow: "0 24px 48px rgba(0,0,0,0.5)" }}
              className="group relative flex flex-col rounded-2xl overflow-hidden border border-slate-700/50 bg-slate-900/40 cursor-pointer"
            >
              <div className="relative w-full h-52 overflow-hidden">
                <Image
                  src={project.image}
                  alt={`Vista del sitio de ${project.title}`}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/30" />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs text-indigo-300 font-medium mb-1.5">
                  {project.kind}
                </p>
                <h3 className="text-white font-semibold text-lg leading-snug mb-2">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                <ul className="flex flex-col gap-2 mb-5">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-300">
                      <Check size={14} className="text-indigo-400 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-400 group-hover:text-indigo-300 transition-colors">
                  Ver el sitio
                  <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
