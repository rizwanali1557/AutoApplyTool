import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BackgroundOrbs from "@/components/BackgroundOrbs";

interface PageHeroProps {
  badge: string;
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
  accent?: "violet" | "cyan" | "teal" | "amber";
  children?: React.ReactNode;
}

const accentMap = {
  violet: "border-accent-violet/20 bg-accent-violet/10 text-accent-violet",
  cyan: "border-cyan-400/20 bg-cyan-400/10 text-cyan-400",
  teal: "border-accent-teal/20 bg-accent-teal/10 text-accent-teal",
  amber: "border-accent-amber/20 bg-accent-amber/10 text-accent-amber",
};

export default function CompanyPageLayout({
  badge,
  title,
  description,
  backHref = "/",
  backLabel = "Back to home",
  accent = "violet",
  children,
}: PageHeroProps) {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <BackgroundOrbs />
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-16">
        <Link
          href={backHref}
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          {backLabel}
        </Link>

        <span
          className={`mb-4 inline-block rounded-full border px-4 py-1.5 text-xs font-semibold ${accentMap[accent]}`}
        >
          {badge}
        </span>
        <h1 className="font-display text-3xl font-bold text-white md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/50 md:text-base">
          {description}
        </p>

        {children && <div className="mt-12">{children}</div>}
      </div>
    </main>
  );
}
