"use client";

import {
  Briefcase,
  Send,
  Calendar,
  Trophy,
  TrendingUp,
} from "lucide-react";
import type { JobApplication } from "@/types/job-tracker";
import { computeStats } from "@/lib/jobTrackerStorage";

interface Props {
  jobs: JobApplication[];
}

const STAT_ITEMS = [
  { key: "total" as const, label: "Total tracked", icon: Briefcase },
  { key: "applied" as const, label: "Applied", icon: Send },
  { key: "interview" as const, label: "Interviews", icon: Calendar },
  { key: "offer" as const, label: "Offers", icon: Trophy },
];

export default function JobTrackerStats({ jobs }: Props) {
  const stats = computeStats(jobs);

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {STAT_ITEMS.map(({ key, label, icon: Icon }) => (
        <div
          key={key}
          className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl"
        >
          <div className="mb-2 flex items-center justify-between">
            <Icon className="h-4 w-4 text-accent-amber" />
            {key === "offer" && stats.offer > 0 && (
              <TrendingUp className="h-3.5 w-3.5 text-accent-teal" />
            )}
          </div>
          <p className="font-display text-2xl font-bold text-white">
            {stats[key]}
          </p>
          <p className="text-xs text-white/45">{label}</p>
        </div>
      ))}
    </div>
  );
}
