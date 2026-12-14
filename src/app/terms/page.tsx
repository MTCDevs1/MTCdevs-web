import type { Metadata } from "next";
import Logo from "@/components/Logo";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos y condiciones | MTCDevs",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#07070f] text-slate-300 px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <div className="mb-10">
          <Logo size="md" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-6">Términos y condiciones</h1>
        <p className="text-slate-400 text-sm mb-8">Última actualización: {new Date().getFullYear()}</p>

        <div className="space-y-6 text-slate-400 leading-relaxed text-sm">
          <p>
            Al acceder o usar el sitio de MTCDevs, aceptás estos términos y
            condiciones.
          </p>

          <h2 className="text-white text-lg font-semibold mt-8 mb-3">Uso del sitio</h2>
          <p>
            Te comprometés a usar este sitio solo con fines lícitos y de acuerdo
            con las leyes aplicables.
          </p>

          <h2 className="text-white text-lg font-semibold mt-8 mb-3">Propiedad intelectual</h2>
          <p>
            Todo el contenido de este sitio, incluidos textos, gráficos y logos,
            pertenece a MTCDevs y está protegido por las leyes de propiedad
            intelectual.
          </p>

          <h2 className="text-white text-lg font-semibold mt-8 mb-3">Responsabilidad</h2>
          <p>
            Este sitio se ofrece &quot;tal cual&quot;. MTCDevs no garantiza que
            toda la información publicada esté completa o libre de errores.
          </p>

          <h2 className="text-white text-lg font-semibold mt-8 mb-3">Contacto</h2>
          <p>
            Si tenés preguntas sobre estos términos, escribinos a{" "}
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
