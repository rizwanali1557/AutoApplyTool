"use client";

import { readinessRingColor } from "@/types/skills-boost";

interface Props {
  score: number;
  label: string;
  size?: number;
}

export default function ReadinessGauge({
  score,
  label,
  size = 140,
}: Props) {
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = readinessRingColor(score);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000 ease-out"
            style={{ filter: `drop-shadow(0 0 8px ${color}66)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="font-display text-3xl font-bold text-white"
            style={{ color }}
          >
            {score}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-white/40">
            / 100
          </span>
        </div>
      </div>
      <span className="mt-2 text-xs font-medium text-white/50">{label}</span>
    </div>
  );
}
