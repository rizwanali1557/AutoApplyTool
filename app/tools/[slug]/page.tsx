import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import BackgroundOrbs from "@/components/BackgroundOrbs";
import { getToolBySlug, accentStyles, tools } from "@/lib/tools";

/** Tools with dedicated routes — skip placeholder generation */
const DEDICATED_TOOL_SLUGS = new Set([
  "resume-builder",
  "linkedin-optimizer",
  "cover-letter",
  "interview-prep",
  "job-tracker",
  "resume-analyzer",
  "skills-boost",
  "auto-apply",
]);

interface ToolPageProps {
  params: { slug: string };
}

/** Pre-render placeholder pages only for tools without dedicated routes */
export function generateStaticParams() {
  return tools
    .filter((tool) => !DEDICATED_TOOL_SLUGS.has(tool.slug))
    .map((tool) => ({ slug: tool.slug }));
}

export function generateMetadata({ params }: ToolPageProps) {
  const tool = getToolBySlug(params.slug);
  if (!tool) return { title: "Tool Not Found" };
  return {
    title: `${tool.title} — CareerShield AI`,
    description: tool.description,
  };
}

export default function ToolPage({ params }: ToolPageProps) {
  const tool = getToolBySlug(params.slug);
  if (!tool) notFound();

  const styles = accentStyles[tool.accentColor];
  const Icon = tool.icon;

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4">
      <BackgroundOrbs />

      <div className="relative z-10 w-full max-w-lg text-center">
        {/* Glowing icon */}
        <div
          className={`mx-auto mb-8 inline-flex h-24 w-24 items-center justify-center rounded-3xl border border-white/10 backdrop-blur-xl ${styles.icon}`}
          style={{
            boxShadow: `0 0 60px ${getGlowColor(tool.accentColor)}`,
          }}
        >
          <Icon className="h-12 w-12" />
        </div>

        <h1 className="font-display text-3xl font-bold text-white md:text-4xl">
          {tool.title}
        </h1>

        <p className="mt-3 text-base text-white/50">{tool.description}</p>

        {/* Coming soon card */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <p className="font-display text-lg font-semibold text-white">
            This tool is launching soon
          </p>
          <p className="mt-2 text-sm text-white/40">
            Full AI-powered functionality is in development. Check back soon for
            the complete experience.
          </p>

          {/* Progress bar */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between text-xs text-white/40">
              <span>In development</span>
              <span>65%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: "65%",
                  background: `linear-gradient(90deg, ${getGlowColor(tool.accentColor)}, ${getGlowColor(tool.accentColor).replace("0.3", "0.6")})`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Back link */}
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white/50 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to dashboard
        </Link>
      </div>
    </main>
  );
}

function getGlowColor(color: string): string {
  const map: Record<string, string> = {
    indigo: "rgba(129,140,248,0.4)",
    blue: "rgba(96,165,250,0.4)",
    rose: "rgba(251,113,133,0.4)",
    violet: "rgba(167,139,250,0.4)",
    teal: "rgba(45,212,191,0.4)",
    amber: "rgba(251,191,36,0.4)",
    pink: "rgba(244,114,182,0.4)",
    orange: "rgba(251,146,60,0.4)",
  };
  return map[color] ?? "rgba(167,139,250,0.4)";
}
