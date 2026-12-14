"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Send, CheckCircle2, MessageCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import EmailLink from "./EmailLink";
import { EMAIL, WHATSAPP_DEFAULT_TEXT, WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/site";

const EMAILJS_SERVICE_ID = "service_8j5p7qk";
const EMAILJS_TEMPLATE_ID = "template_ntubwx9";
const EMAILJS_PUBLIC_KEY = "hBLgwkK27BOo8Xch2";

const businessTypes = [
  "Comercio / Local a la calle",
  "Restaurante, cafetería o panadería",
  "Servicios profesionales",
  "Salud y bienestar",
  "Tienda online",
  "Inmobiliaria",
  "Educación",
  "Automotora",
  "Tecnología / Startup",
  "Otro",
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    businessType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          business_type: form.businessType || "—",
          message: form.phone
            ? `${form.message}\n\nWhatsApp / teléfono: ${form.phone}`
            : form.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-700/80 bg-white/[0.04] px-4 py-3 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/30 transition-all duration-200";

  return (
    <section id="contact" className="scroll-mt-20 relative py-28 px-6 overflow-hidden">
      <div className="blob w-[500px] h-[500px] bg-indigo-700/10 top-0 left-1/2 -translate-x-1/2" />

      <div ref={ref} className="relative z-10 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-4"
        >
          Contacto
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold tracking-tight mb-5"
        >
          Contanos sobre{" "}
          <span className="gradient-text">tu negocio</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-slate-400 text-lg mb-14 max-w-lg"
        >
          Completá el formulario o escribinos directo por WhatsApp. La
          primera charla es gratis y sin compromiso.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                >
                  <CheckCircle2
                    size={56}
                    className="text-indigo-400 mb-5 mx-auto"
                  />
                </motion.div>
                <h3 className="text-white text-2xl font-semibold mb-3">
                  ¡Mensaje enviado!
                </h3>
                <p className="text-slate-400 max-w-xs">
                  Gracias. Te respondemos en menos de 24 horas.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1.5 ml-1">
                      Nombre
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Tu nombre"
                      value={form.name}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1.5 ml-1">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="tu@email.com"
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-500 mb-1.5 ml-1">
                    WhatsApp o teléfono (opcional)
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="09X XXX XXX"
                    value={form.phone}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1.5 ml-1">
                    Rubro
                  </label>
                  <select
                    name="businessType"
                    value={form.businessType}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="" disabled>
                      Elegí tu rubro
                    </option>
                    {businessTypes.map((t) => (
                      <option
                        key={t}
                        value={t}
                        className="bg-[#0d0d1a] text-slate-200"
                      >
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                </div>

                <div>
                  <label className="block text-xs text-slate-500 mb-1.5 ml-1">
                    ¿Qué necesitás?
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Contanos a qué se dedica tu negocio y qué te gustaría resolver..."
                    value={form.message}
                    onChange={handleChange}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {error && (
                  <p className="text-red-400 text-sm text-center">
                    No se pudo enviar. Probá de nuevo o escribinos por WhatsApp.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 glow-blue hover:scale-[1.02] mt-2"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar mensaje
                      <Send
                        size={14}
                        className="group-hover:translate-x-0.5 transition-transform"
                      />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {/* Email */}
            <EmailLink className="group flex items-center gap-4 rounded-2xl border border-slate-800/80 bg-white/[0.025] p-5 hover:border-indigo-500/40 hover:bg-white/[0.04] transition-all duration-200">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-500/20 transition-colors">
                <Mail size={18} className="text-indigo-400" />
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-0.5">Email</p>
                <p className="text-slate-200 text-sm font-medium">
                  {EMAIL}
                </p>
              </div>
            </EmailLink>

            {/* WhatsApp */}
            <a
              href={whatsappUrl(WHATSAPP_DEFAULT_TEXT)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-slate-800/80 bg-white/[0.025] p-5 hover:border-green-500/40 hover:bg-white/[0.04] transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-green-500/20 transition-colors">
                <MessageCircle size={18} className="text-green-400" />
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-0.5">WhatsApp</p>
                <p className="text-slate-200 text-sm font-medium">
                  {WHATSAPP_DISPLAY}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  La forma más rápida de hablar con nosotros
                </p>
              </div>
            </a>

            {/* Availability note */}
            <div className="rounded-2xl border border-slate-800/40 bg-white/[0.015] p-5">
              <p className="text-slate-500 text-xs leading-relaxed">
                Respondemos en menos de{" "}
                <span className="text-slate-300">24 horas</span>. Si es
                urgente, WhatsApp es la vía más rápida.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
