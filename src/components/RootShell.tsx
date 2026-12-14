import type { ReactNode } from "react";
import { Geist } from "next/font/google";
import { LangProvider } from "./LangProvider";
import type { Lang } from "@/lib/content";
import { EMAIL, SITE_URL, WHATSAPP_NUMBER } from "@/lib/site";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// html y body compartidos por la versión en español (/) y en inglés (/en).
export default function RootShell({
  lang,
  description,
  children,
}: {
  lang: Lang;
  description: string;
  children: ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "MTCDevs",
    url: lang === "en" ? `${SITE_URL}/en` : SITE_URL,
    email: EMAIL,
    telephone: `+${WHATSAPP_NUMBER}`,
    description,
    inLanguage: lang,
    availableLanguage: ["es", "en"],
    areaServed: [
      { "@type": "City", name: "Montevideo" },
      { "@type": "Country", name: "Uruguay" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Montevideo",
      addressCountry: "UY",
    },
    sameAs: [
      "https://www.instagram.com/mtc_devs",
      "https://www.tiktok.com/@mtcdevs",
      "https://x.com/DevsMtc95198",
    ],
  };

  return (
    <html lang={lang} className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#07070f] text-slate-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LangProvider lang={lang}>{children}</LangProvider>
      </body>
    </html>
  );
}
