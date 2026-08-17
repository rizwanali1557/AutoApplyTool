import type { Metadata } from "next";
import CompanyPageLayout from "@/components/company/CompanyPageLayout";
import LegalDocument from "@/components/company/LegalDocument";
import { cookieSections, LEGAL_LAST_UPDATED } from "@/lib/legalContent";

export const metadata: Metadata = {
  title: "Cookie Policy — CareerShield AI",
  description: "How CareerShield AI uses cookies and local storage on your device.",
};

export default function CookiesPage() {
  return (
    <CompanyPageLayout
      badge="Legal"
      title="Cookie Policy"
      description="Information about cookies, local storage, and how to manage your preferences."
      accent="violet"
    >
      <LegalDocument sections={cookieSections} lastUpdated={LEGAL_LAST_UPDATED} />
    </CompanyPageLayout>
  );
}
