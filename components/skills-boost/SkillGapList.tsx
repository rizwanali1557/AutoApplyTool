"use client";

import type { SkillGap } from "@/types/skills-boost";
import {
  CATEGORY_LABELS,
  PRIORITY_STYLE,
  categoryBarColor,
} from "@/types/skills-boost";

interface Props {
  gaps: SkillGap[];
}

export default function SkillGapList({ gaps }: Props) {
  return (
    <div className="space-y-3">
      {gaps.map((gap) => {
        const currentPct = (gap.currentLevel / 5) * 100;
        const targetPct = (gap.targetLevel / 5) * 100;
        const barColor = categoryBarColor(gap.category);

        return (
          <div
            key={gap.skill}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
          >
            <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-white">
                    {gap.skill}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${PRIORITY_STYLE[gap.priority].badge}`}
                  >
                    {PRIORITY_STYLE[gap.priority].label}
                  </span>
                </div>
                <p className="mt-0.5 text-[10px] uppercase tracking-wider text-white/35">
                  {CATEGORY_LABELS[gap.category]}
                </p>
              </div>
              <span className="font-mono text-xs text-white/50">
                {gap.currentLevel} → {gap.targetLevel}
              </span>
            </div>

            <div className="relative mb-2 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="absolute inset-y-0 left-0 rounded-full opacity-90"
                style={{ width: `${currentPct}%`, backgroundColor: barColor }}
              />
              <div
                className="absolute inset-y-0 rounded-full border-2 border-dashed border-white/40"
                style={{ width: `${targetPct}%` }}
                title="Target level"
              />
            </div>

            <p className="text-xs leading-relaxed text-white/45">
              {gap.gapReason}
            </p>
          </div>
        );
      })}
    </div>
  );
}
