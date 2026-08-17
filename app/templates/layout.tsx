import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Templates — CareerShield AI",
  description:
    "Professional resume, cover letter, and LinkedIn templates optimized for ATS and recruiters.",
};

export default function TemplatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
