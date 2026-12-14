import type { Metadata } from "next";
import "../globals.css";
import RootShell from "@/components/RootShell";
import { SITE_URL } from "@/lib/site";
import { languageAlternates } from "@/lib/seo";

const title = "MTCDevs | Websites and AI WhatsApp chatbots for small businesses";
const description =
  "We build websites, AI WhatsApp chatbots and process automation for small businesses. Based in Montevideo, Uruguay, working with clients anywhere. Free first call.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "web development",
    "small business website",
    "WhatsApp chatbot",
    "AI chatbot",
    "process automation",
    "custom software",
    "web developer Uruguay",
    "nearshore web development",
  ],
  alternates: languageAlternates("/", "/en", "/en"),
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/en`,
    siteName: "MTCDevs",
    locale: "en_US",
    alternateLocale: ["es_UY"],
    type: "website",
  },
  twitter: { card: "summary", title, description },
};

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <RootShell lang="en" description={description}>
      {children}
    </RootShell>
  );
}
