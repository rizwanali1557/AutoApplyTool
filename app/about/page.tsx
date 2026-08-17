import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Target, Users, Zap } from "lucide-react";
import CompanyPageLayout from "@/components/company/CompanyPageLayout";

export const metadata: Metadata = {
  title: "About — CareerShield AI",
  description:
    "Learn about CareerShield AI — the AI-powered career command center helping professionals stay layoff-proof.",
};

const stats = [
  { value: "8", label: "AI career tools" },
  { value: "1", label: "Unified platform" },
  { value: "24/7", label: "Always-on prep" },
];

const pillars = [
  {
    icon: Shield,
    title: "Layoff-proof by design",
    text: "We built CareerShield because job security shouldn't depend on luck. Resumes, interviews, applications, and upskilling — one place when it matters most.",
  },
  {
    icon: Target,
    title: "Role-specific AI",
    text: "Generic advice fails. Every tool tailors output to your target role, job description, and experience level — not one-size-fits-all templates.",
  },
  {
    icon: Zap,
    title: "Speed without shortcuts",
    text: "Apply faster, prep smarter, but never sacrifice honesty. We don't fabricate credentials or auto-submit without your review.",
  },
  {
    icon: Users,
    title: "Built for real job seekers",
    text: "From fresh grads to senior leaders switching industries — workflows that match how people actually search, apply, and interview today.",
  },
];

export default function AboutPage() {
  return (
    <CompanyPageLayout
      badge="About Us"
      title="Become layoff-proof"
      description="CareerShield AI is your career command center — AI tools to build resumes, ace interviews, optimize LinkedIn, track applications, and close skill gaps before the market moves."
      accent="cyan"
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center backdrop-blur-xl"
          >
            <p className="font-display text-2xl font-bold text-white">
              {s.value}
            </p>
            <p className="mt-1 text-xs text-white/45">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {pillars.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-400">
              <Icon className="h-5 w-5" />
            </div>
            <h2 className="font-display text-base font-semibold text-white">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/50">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-accent-violet/20 bg-gradient-to-br from-accent-violet/10 to-transparent p-8">
        <h2 className="font-display text-xl font-semibold text-white">
          Our mission
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-white/55">
          Give every professional the same strategic edge that top recruiters
          and career coaches provide — accessible, affordable, and available the
          moment you need it. Whether you&apos;re actively searching or
          building defenses before you have to, CareerShield keeps you ready.
        </p>
        <Link
          href="/get-started"
          className="mt-6 inline-flex rounded-xl bg-gradient-to-r from-accent-violet to-cyan-400 px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
        >
          Get started free
        </Link>
      </div>
    </CompanyPageLayout>
  );
}
