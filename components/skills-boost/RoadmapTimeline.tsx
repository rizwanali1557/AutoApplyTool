"use client";

import { CheckCircle2 } from "lucide-react";
import type { RoadmapPhase } from "@/types/skills-boost";

interface Props {
  phases: RoadmapPhase[];
}

export default function RoadmapTimeline({ phases }: Props) {
  return (
    <div className="relative space-y-0">
      {phases.map((phase, i) => (
        <div key={phase.phase} className="relative flex gap-4 pb-8 last:pb-0">
          {i < phases.length - 1 && (
            <div
              className="absolute left-[15px] top-8 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-accent-orange/50 to-accent-orange/10"
              aria-hidden
            />
          )}

          <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent-orange/40 bg-accent-orange/15 text-xs font-bold text-accent-orange">
            {i + 1}
          </div>

          <div className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-accent-orange/30 bg-accent-orange/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-orange">
                {phase.phase}
              </span>
              <h4 className="font-display text-sm font-semibold text-white">
                {phase.title}
              </h4>
            </div>
            <p className="mb-3 text-xs text-white/50">{phase.focus}</p>

            {phase.skills.length > 0 && (
              <div className="mb-3 flex flex-wrap gap-1.5">
                {phase.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-white/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}

            <ul className="space-y-1.5">
              {phase.milestones.map((m) => (
                <li
                  key={m}
                  className="flex items-start gap-2 text-xs text-white/55"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-teal/70" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
