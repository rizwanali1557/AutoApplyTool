"use client";

import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Check,
  Copy,
  Lightbulb,
  Rocket,
  Target,
  Zap,
} from "lucide-react";
import { useState } from "react";
import type { SkillsBoostResponse } from "@/types/skills-boost";
import { PRIORITY_STYLE, readinessColor } from "@/types/skills-boost";
import { formatSkillsBoostPlan } from "@/lib/skillsBoostApi";
import ReadinessGauge from "./ReadinessGauge";
import CategoryScoreGrid from "./CategoryScoreGrid";
import SkillGapList from "./SkillGapList";
import RoadmapTimeline from "./RoadmapTimeline";

interface Props {
  result: SkillsBoostResponse | null;
  loading: boolean;
}

const RESOURCE_ICON = {
  course: BookOpen,
  certification: Award,
  project: Rocket,
  book: BookOpen,
  practice: Target,
} as const;

const EFFORT_STYLE = {
  low: "text-accent-teal",
  medium: "text-accent-amber",
  high: "text-accent-rose",
};

export default function SkillsBoostResults({ result, loading }: Props) {
  const [copied, setCopied] = useState(false);

  if (loading) {
    return (
      <div className="flex h-full min-h-[480px] flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:min-h-0">
        <div className="mx-auto h-32 w-32 animate-pulse rounded-full bg-white/10" />
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-14 animate-pulse rounded-xl bg-white/10" />
          ))}
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 animate-pulse rounded-xl bg-white/10" />
        ))}
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex h-full min-h-[480px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center lg:min-h-0">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent-orange/20 bg-accent-orange/10">
          <Award className="h-8 w-8 text-accent-orange/70" />
        </div>
        <p className="font-display text-lg font-semibold text-white/70">
          Your personalized roadmap appears here
        </p>
        <p className="mt-2 max-w-sm text-sm text-white/40">
          Enter your target role and current skills — we&apos;ll map gaps,
          quick wins, and a 90-day learning plan aligned to how you actually
          hire.
        </p>
      </div>
    );
  }

  const copyPlan = async () => {
    await navigator.clipboard.writeText(formatSkillsBoostPlan(result));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="custom-scroll flex h-full max-h-[calc(100vh-10rem)] flex-col overflow-y-auto rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl lg:min-h-0"
    >
      <div className="border-b border-white/10 p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <ReadinessGauge score={result.readinessScore} label="Readiness" />
            <div className="min-w-[200px] flex-1">
              <p
                className={`font-display text-lg font-bold ${readinessColor(result.readinessScore)}`}
              >
                {result.readinessLabel}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {result.summary}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={copyPlan}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-2 text-xs text-white/60 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-accent-teal" /> Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> Copy plan
              </>
            )}
          </button>
        </div>

        <div className="mt-5 rounded-xl border border-accent-orange/20 bg-accent-orange/5 p-4">
          <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-orange">
            <Lightbulb className="h-3.5 w-3.5" />
            Market pulse
          </div>
          <p className="text-sm leading-relaxed text-white/65">
            {result.marketInsight}
          </p>
        </div>
      </div>

      <div className="space-y-6 p-5">
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/40">
            Category readiness
          </h3>
          <CategoryScoreGrid scores={result.categoryScores} />
        </div>

        {result.existingStrengths.length > 0 && (
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/40">
              Leverage these strengths
            </h3>
            <div className="flex flex-wrap gap-2">
              {result.existingStrengths.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent-teal/30 bg-accent-teal/10 px-3 py-1 text-xs text-accent-teal"
                >
                  <Check className="h-3 w-3" />
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {result.quickWins.length > 0 && (
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/40">
              <Zap className="h-3.5 w-3.5 text-accent-amber" />
              Quick wins
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {result.quickWins.map((win) => (
                <div
                  key={win.action}
                  className="rounded-xl border border-accent-amber/20 bg-accent-amber/5 p-3"
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-white">
                      {win.action}
                    </span>
                    <span className="shrink-0 text-[10px] font-semibold uppercase text-accent-amber">
                      {win.timeframe}
                    </span>
                  </div>
                  <p className="text-xs text-white/45">{win.impact}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {result.skillGaps.length > 0 && (
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/40">
              Skill gaps to close
            </h3>
            <SkillGapList gaps={result.skillGaps} />
          </div>
        )}

        {result.roadmap.length > 0 && (
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/40">
              90-day learning roadmap
            </h3>
            <RoadmapTimeline phases={result.roadmap} />
          </div>
        )}

        {result.resources.length > 0 && (
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/40">
              Curated resources
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {result.resources.map((r) => {
                const Icon = RESOURCE_ICON[r.type] ?? BookOpen;
                return (
                  <div
                    key={`${r.title}-${r.platform}`}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                  >
                    <div className="mb-2 flex items-start gap-2">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-orange/15 text-accent-orange">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white">
                          {r.title}
                        </p>
                        <p className="text-[10px] text-white/40">
                          {r.platform} · {r.type}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-white/45">{r.why}</p>
                    <span
                      className={`mt-2 inline-block text-[10px] font-semibold uppercase ${EFFORT_STYLE[r.effort]}`}
                    >
                      {r.effort} effort
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {result.certifications.length > 0 && (
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/40">
              Certifications worth pursuing
            </h3>
            <div className="space-y-2">
              {result.certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-accent-orange" />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-white">
                        {cert.name}
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase ${PRIORITY_STYLE[cert.priority].badge}`}
                      >
                        {PRIORITY_STYLE[cert.priority].label}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-white/45">
                      {cert.relevance}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
