import type { Metadata } from "next";
import Logo from "@/components/Logo";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad | MTCDevs",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#07070f] text-slate-300 px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <div className="mb-10">
          <Logo size="md" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-6">Política de privacidad</h1>
        <p className="text-slate-400 text-sm mb-8">Última actualización: {new Date().getFullYear()}</p>

        <div className="space-y-6 text-slate-400 leading-relaxed text-sm">
          <p>
            En MTCDevs cuidamos tu privacidad. Esta política explica qué datos
            recopilamos cuando visitás este sitio o te comunicás con nosotros, y
            cómo los usamos.
          </p>

          <h2 className="text-white text-lg font-semibold mt-8 mb-3">Qué datos recopilamos</h2>
          <p>
            Los datos que nos das directamente, por ejemplo tu nombre, email,
            teléfono, rubro y los mensajes que nos enviás por el formulario de
            contacto, por WhatsApp o por email.
          </p>

          <h2 className="text-white text-lg font-semibold mt-8 mb-3">Para qué los usamos</h2>
          <p>
            Los usamos para responder tus consultas, prestarte nuestros servicios
            y mejorar este sitio. No vendemos ni compartimos tus datos personales
            con terceros con fines comerciales.
          </p>

          <h2 className="text-white text-lg font-semibold mt-8 mb-3">Contacto</h2>
          <p>
            Si tenés preguntas sobre esta política, escribinos a{" "}
            <a href={`mailto:${EMAIL}`} className="text-indigo-400 hover:text-indigo-300">
              {EMAIL}
            </a>
            .
          </p>
        </div>

        <div className="mt-12">
          <a href="/" className="text-indigo-400 hover:text-indigo-300 text-sm transition-colors">
            ← Volver al inicio
          </a>
        </div>
      </div>
    </main>
  );
}
