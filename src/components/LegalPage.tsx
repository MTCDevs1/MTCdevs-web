"use client";

import Logo from "@/components/Logo";
import { useContent } from "@/components/LangProvider";
import { EMAIL } from "@/lib/site";

export default function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const c = useContent();
  const page = kind === "privacy" ? c.privacyPage : c.termsPage;

  return (
    <main className="min-h-screen bg-[#07070f] text-slate-300 px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <div className="mb-10">
          <Logo size="md" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-6">{page.title}</h1>
        <p className="text-slate-400 text-sm mb-8">
          {page.updated} {new Date().getFullYear()}
        </p>

        <div className="space-y-6 text-slate-400 leading-relaxed text-sm">
          {page.sections.map((s, i) => (
            <div key={i}>
              {s.heading && (
                <h2 className="text-white text-lg font-semibold mt-8 mb-3">{s.heading}</h2>
              )}
              <p>{s.text}</p>
            </div>
          ))}

          <h2 className="text-white text-lg font-semibold mt-8 mb-3">{page.contactHeading}</h2>
          <p>
            {page.contactText}{" "}
            <a href={`mailto:${EMAIL}`} className="text-indigo-400 hover:text-indigo-300">
              {EMAIL}
            </a>
            .
          </p>
        </div>

        <div className="mt-12">
          <a href={c.home} className="text-indigo-400 hover:text-indigo-300 text-sm transition-colors">
            {page.back}
          </a>
        </div>
      </div>
    </main>
  );
}
