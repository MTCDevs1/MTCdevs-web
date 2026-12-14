import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Política de privacidad | MTCDevs",
  alternates: languageAlternates("/privacy", "/en/privacy", "/privacy"),
};

export default function Page() {
  return <LegalPage kind="privacy" />;
}
