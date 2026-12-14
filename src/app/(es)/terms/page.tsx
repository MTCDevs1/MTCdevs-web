import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Términos y condiciones | MTCDevs",
  alternates: languageAlternates("/terms", "/en/terms", "/terms"),
};

export default function Page() {
  return <LegalPage kind="terms" />;
}
