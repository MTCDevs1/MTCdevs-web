import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Policy | MTCDevs",
  alternates: languageAlternates("/privacy", "/en/privacy", "/en/privacy"),
};

export default function Page() {
  return <LegalPage kind="privacy" />;
}
