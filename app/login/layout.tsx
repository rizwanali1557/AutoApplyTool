import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log In — CareerShield AI",
  description: "Sign in to your CareerShield AI account and access your career toolkit.",
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
