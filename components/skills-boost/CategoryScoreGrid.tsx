"use client";

import type { CategoryScores, SkillCategory } from "@/types/skills-boost";
import { CATEGORY_LABELS, categoryBarColor } from "@/types/skills-boost";

interface Props {
  scores: CategoryScores;
}

export default function CategoryScoreGrid({ scores }: Props) {
  const entries = (
    Object.entries(scores) as [SkillCategory, number][]
  ).sort((a, b) => b[1] - a[1]);

  return (
    <div className="grid grid-cols-2 gap-3">
      {entries.map(([category, score]) => (
        <div
          key={category}
          className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-white/70">
              {CATEGORY_LABELS[category]}
            </span>
            <span className="font-display text-sm font-bold text-white">
              {score}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${score}%`,
                backgroundColor: categoryBarColor(category),
                boxShadow: `0 0 12px ${categoryBarColor(category)}55`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
