import type { Metadata } from "next";
import "../globals.css";
import RootShell from "@/components/RootShell";
import { SITE_URL } from "@/lib/site";
import { languageAlternates } from "@/lib/seo";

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
  alternates: languageAlternates("/", "/en", "/"),
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "MTCDevs",
    locale: "es_UY",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: { card: "summary", title, description },
};

export default function SpanishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <RootShell lang="es" description={description}>
      {children}
    </RootShell>
  );
}
