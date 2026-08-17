import type { Metadata } from "next";
import CompanyPageLayout from "@/components/company/CompanyPageLayout";
import LegalDocument from "@/components/company/LegalDocument";
import { privacySections, LEGAL_LAST_UPDATED } from "@/lib/legalContent";

export const metadata: Metadata = {
  title: "Privacy Policy — CareerShield AI",
  description: "How CareerShield AI collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <CompanyPageLayout
      badge="Legal"
      title="Privacy Policy"
      description="How we handle your data when you use CareerShield AI tools and services."
      accent="violet"
    >
      <LegalDocument sections={privacySections} lastUpdated={LEGAL_LAST_UPDATED} />
    </CompanyPageLayout>
  );
}
