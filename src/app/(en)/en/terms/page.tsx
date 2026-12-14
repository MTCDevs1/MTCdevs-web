import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Terms of Service | MTCDevs",
  alternates: languageAlternates("/terms", "/en/terms", "/en/terms"),
};

export default function Page() {
  return <LegalPage kind="terms" />;
}
