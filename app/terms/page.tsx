import type { Metadata } from "next";
import CompanyPageLayout from "@/components/company/CompanyPageLayout";
import LegalDocument from "@/components/company/LegalDocument";
import { termsSections, LEGAL_LAST_UPDATED } from "@/lib/legalContent";

export const metadata: Metadata = {
  title: "Terms of Service — CareerShield AI",
  description: "Terms and conditions for using CareerShield AI career tools and services.",
};

export default function TermsPage() {
  return (
    <CompanyPageLayout
      badge="Legal"
      title="Terms of Service"
      description="Please read these terms carefully before using CareerShield AI."
      accent="violet"
    >
      <LegalDocument sections={termsSections} lastUpdated={LEGAL_LAST_UPDATED} />
    </CompanyPageLayout>
  );
}
