"use client";

import { motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Check,
  Tag,
  Layout,
} from "lucide-react";
import { useState } from "react";
import type { AnalyzeResumeResponse } from "@/types/resume-analyzer";
import { scoreColor } from "@/types/resume-analyzer";
import ScoreRing from "./ScoreRing";
import { formatAnalysisReport } from "@/lib/resumeAnalyzerApi";

interface Props {
  result: AnalyzeResumeResponse | null;
  loading: boolean;
}

const PRIORITY_STYLE = {
  high: "border-accent-rose/30 bg-accent-rose/10 text-accent-rose",
  medium: "border-accent-amber/30 bg-accent-amber/10 text-accent-amber",
  low: "border-white/15 bg-white/5 text-white/50",
};

export default function AnalysisResults({ result, loading }: Props) {
  const [copied, setCopied] = useState(false);

  if (loading) {
    return (
      <div className="flex h-full min-h-[480px] flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:min-h-0">
        <div className="mx-auto h-32 w-32 animate-pulse rounded-full bg-white/10" />
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-16 animate-pulse rounded-xl bg-white/10" />
        ))}
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex h-full min-h-[480px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center lg:min-h-0">
        <Layout className="mb-4 h-10 w-10 text-accent-pink/50" />
        <p className="font-display text-lg font-semibold text-white/70">
          Your ATS report appears here
        </p>
        <p className="mt-2 max-w-sm text-sm text-white/40">
          Import from Resume Builder or paste your resume, then run analysis for
          instant scores and fixes.
        </p>
      </div>
    );
  }

  const copyReport = async () => {
    await navigator.clipboard.writeText(formatAnalysisReport(result));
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
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-6">
            <ScoreRing score={result.atsScore} label="ATS Score" />
            <ScoreRing score={result.overallScore} label="Overall" size={120} />
          </div>
          <button
            type="button"
            onClick={copyReport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-2 text-xs text-white/60 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-accent-teal" /> Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> Copy report
              </>
            )}
          </button>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-white/65">
          {result.summary}
        </p>
      </div>

      <div className="space-y-5 p-5">
        {result.sections.length > 0 && (
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/40">
              Section breakdown
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {result.sections.map((s) => (
                <div
                  key={s.name}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-sm font-medium text-white">
                      {s.name}
                    </span>
                    <span className={`text-sm font-bold ${scoreColor(s.score)}`}>
                      {s.score}
                    </span>
                  </div>
                  <p className="text-xs text-white/45">{s.feedback}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {result.strengths.length > 0 && (
          <div>
            <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent-teal">
              <CheckCircle2 className="h-3.5 w-3.5" /> Strengths
            </h3>
            <ul className="space-y-1.5">
              {result.strengths.map((s) => (
                <li key={s} className="text-sm text-white/70">
                  • {s}
                </li>
              ))}
            </ul>
          </div>
        )}

        {result.improvements.length > 0 && (
          <div>
            <h3 className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent-pink">
              <AlertTriangle className="h-3.5 w-3.5" /> Action items
            </h3>
            <div className="space-y-2">
              {result.improvements.map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <span
                    className={`mb-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase ${PRIORITY_STYLE[item.priority]}`}
                  >
                    {item.priority}
                  </span>
                  <p className="text-sm text-white/80">{item.issue}</p>
                  <p className="mt-1 text-xs text-accent-teal">→ {item.fix}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {result.keywordGaps.length > 0 && (
          <div>
            <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/40">
              <Tag className="h-3.5 w-3.5" /> Missing keywords
            </h3>
            <div className="flex flex-wrap gap-2">
              {result.keywordGaps.map((k) => (
                <span
                  key={k}
                  className="rounded-full border border-accent-pink/30 bg-accent-pink/10 px-3 py-1 text-xs text-accent-pink"
                >
                  {k}
                </span>
              ))}
            </div>
          </div>
        )}

        {result.formattingTips.length > 0 && (
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <h3 className="mb-2 text-xs font-semibold uppercase text-white/40">
              Formatting tips
            </h3>
            <ul className="space-y-1.5">
              {result.formattingTips.map((t) => (
                <li key={t} className="text-xs text-white/55">
                  • {t}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}
