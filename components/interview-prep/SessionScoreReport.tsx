"use client";

import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  MinusCircle,
  XCircle,
} from "lucide-react";
import type { InterviewTurn } from "@/types/interview-prep";

export type AnswerRating = "strong" | "fair" | "weak" | "poor";

export function getAnswerRating(score: number): AnswerRating {
  if (score >= 8) return "strong";
  if (score >= 6) return "fair";
  if (score >= 4) return "weak";
  return "poor";
}

const RATING_META: Record<
  AnswerRating,
  { label: string; color: string; bar: string; icon: typeof CheckCircle2 }
> = {
  strong: {
    label: "Strong",
    color: "text-accent-teal",
    bar: "#2DD4BF",
    icon: CheckCircle2,
  },
  fair: {
    label: "Fair",
    color: "text-accent-amber",
    bar: "#FBBF24",
    icon: MinusCircle,
  },
  weak: {
    label: "Needs work",
    color: "text-accent-orange",
    bar: "#FB923C",
    icon: AlertCircle,
  },
  poor: {
    label: "Weak",
    color: "text-accent-rose",
    bar: "#FB7185",
    icon: XCircle,
  },
};

function scoreRingColor(score: number): string {
  if (score >= 80) return "#2DD4BF";
  if (score >= 60) return "#FBBF24";
  if (score >= 40) return "#FB923C";
  return "#FB7185";
}

function OverallRing({ score }: { score: number }) {
  const size = 120;
  const stroke = 9;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = scoreRingColor(score);

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ filter: `drop-shadow(0 0 8px ${color}66)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-2xl font-bold" style={{ color }}>
          {score}
        </span>
        <span className="text-[9px] uppercase tracking-wider text-white/40">
          / 100
        </span>
      </div>
    </div>
  );
}

interface Props {
  turns: InterviewTurn[];
  overallScore?: number;
}

export default function SessionScoreReport({ turns, overallScore }: Props) {
  const scored = turns.filter((t) => t.feedback);
  if (scored.length === 0) return null;

  const avgFromTurns =
    scored.reduce((sum, t) => sum + (t.feedback?.score ?? 0), 0) /
    scored.length;

  const displayScore = Math.round(
    overallScore != null ? overallScore * 10 : avgFromTurns * 10
  );

  const counts = { strong: 0, fair: 0, weak: 0, poor: 0 };
  scored.forEach((t) => {
    counts[getAnswerRating(t.feedback!.score)]++;
  });

  const label =
    displayScore >= 80
      ? "Interview ready"
      : displayScore >= 60
        ? "Good foundation"
        : displayScore >= 40
          ? "Room to improve"
          : "Needs focused practice";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
    >
      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/40">
        Performance scorecard
      </p>

      <div className="mb-5 flex flex-wrap items-center gap-5">
        <OverallRing score={displayScore} />
        <div className="min-w-[160px] flex-1">
          <p className="font-display text-lg font-semibold text-white">
            {label}
          </p>
          <p className="mt-1 text-xs text-white/45">
            {scored.length} questions · avg{" "}
            {avgFromTurns.toFixed(1)}/10 per answer
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {(Object.entries(counts) as [AnswerRating, number][])
              .filter(([, n]) => n > 0)
              .map(([rating, count]) => {
                const meta = RATING_META[rating];
                const Icon = meta.icon;
                return (
                  <span
                    key={rating}
                    className={`inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-semibold ${meta.color}`}
                  >
                    <Icon className="h-3 w-3" />
                    {count} {meta.label}
                  </span>
                );
              })}
          </div>
        </div>
      </div>

      {/* Bar chart */}
      <div className="mb-4">
        <p className="mb-3 text-[10px] uppercase tracking-wider text-white/35">
          Score by question
        </p>
        <div className="flex items-end justify-between gap-2 sm:gap-3">
          {scored.map((turn, i) => {
            const score = turn.feedback!.score;
            const rating = getAnswerRating(score);
            const meta = RATING_META[rating];
            const heightPct = Math.max(12, (score / 10) * 100);

            return (
              <div
                key={turn.id}
                className="flex min-w-0 flex-1 flex-col items-center gap-1.5"
              >
                <span className={`text-xs font-bold ${meta.color}`}>
                  {score}
                </span>
                <div className="flex h-24 w-full items-end justify-center">
                  <motion.div
                    className="w-full max-w-[36px] rounded-t-md"
                    style={{ backgroundColor: meta.bar }}
                    initial={{ height: 0 }}
                    animate={{ height: `${heightPct}%` }}
                    transition={{ duration: 0.6, delay: i * 0.08 }}
                  />
                </div>
                <span className="text-[10px] text-white/35">Q{i + 1}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Per-question breakdown */}
      <div className="space-y-2 border-t border-white/10 pt-4">
        <p className="mb-2 text-[10px] uppercase tracking-wider text-white/35">
          Answer breakdown
        </p>
        {scored.map((turn, i) => {
          const score = turn.feedback!.score;
          const rating = getAnswerRating(score);
          const meta = RATING_META[rating];
          const Icon = meta.icon;
          const isWeak = rating === "weak" || rating === "poor";

          return (
            <div
              key={turn.id}
              className={`rounded-xl border p-3 ${
                isWeak
                  ? "border-accent-rose/25 bg-accent-rose/5"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold text-white/40">
                      Q{i + 1}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-semibold ${meta.color}`}
                    >
                      <Icon className="h-3 w-3" />
                      {meta.label}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-white/60">
                    {turn.question}
                  </p>
                </div>
                <span
                  className={`shrink-0 font-display text-sm font-bold ${meta.color}`}
                >
                  {score}/10
                </span>
              </div>

              {isWeak && turn.feedback!.improvements[0] && (
                <p className="mt-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] text-white/50">
                  <span className="font-medium text-accent-rose">Fix: </span>
                  {turn.feedback!.improvements[0]}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
