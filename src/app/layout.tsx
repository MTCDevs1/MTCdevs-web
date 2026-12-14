import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { EMAIL, SITE_URL, WHATSAPP_NUMBER } from "@/lib/site";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const title = "MTCDevs | Páginas web y chatbots de WhatsApp para negocios en Montevideo";
const description =
  "Hacemos páginas web, chatbots de WhatsApp con IA y automatizaciones para negocios de Montevideo y todo Uruguay. Primera charla gratis.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "páginas web Montevideo",
    "diseño web Uruguay",
    "desarrollo web Montevideo",
    "chatbot WhatsApp",
    "chatbot con IA",
    "automatización de procesos",
    "sistemas a medida",
    "tienda online Uruguay",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "MTCDevs",
    locale: "es_UY",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "MTCDevs",
  url: SITE_URL,
  email: EMAIL,
  telephone: `+${WHATSAPP_NUMBER}`,
  description,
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#07070f] text-slate-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
