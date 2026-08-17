import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources — CareerShield AI",
  description:
    "Career guides, checklists, and interview prep resources to help you stay layoff-proof.",
};

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
