import type {
  SkillsBoostRequest,
  SkillsBoostResponse,
  SkillsBoostInput,
} from "@/types/skills-boost";
import {
  CATEGORY_LABELS,
  EXPERIENCE_LABELS,
  PRIORITY_STYLE,
} from "@/types/skills-boost";

export async function generateSkillsPlan(
  data: SkillsBoostRequest
): Promise<SkillsBoostResponse> {
  const res = await fetch("/api/skills-boost", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error ?? "Couldn't build your skills plan");
  }
  return json as SkillsBoostResponse;
}

export function validateSkillsBoostInput(
  data: SkillsBoostInput
): string | null {
  if (!data.targetRole.trim()) {
    return "Enter your target role to personalize recommendations";
  }
  const hasSkills = data.currentSkills.length >= 2;
  const hasBackground = data.background.trim().length >= 60;
  if (!hasSkills && !hasBackground) {
    return "Add at least 2 skills or paste a short background / resume summary";
  }
  return null;
}

export function formatSkillsBoostPlan(result: SkillsBoostResponse): string {
  const lines = [
    `Career Readiness: ${result.readinessScore}/100 — ${result.readinessLabel}`,
    "",
    result.summary,
    "",
    "CATEGORY SCORES",
    ...Object.entries(result.categoryScores).map(
      ([k, v]) => `• ${CATEGORY_LABELS[k as keyof typeof CATEGORY_LABELS]}: ${v}/100`
    ),
    "",
    "EXISTING STRENGTHS",
    ...result.existingStrengths.map((s) => `• ${s}`),
    "",
    "SKILL GAPS",
    ...result.skillGaps.map(
      (g) =>
        `[${PRIORITY_STYLE[g.priority].label}] ${g.skill} (${g.currentLevel}→${g.targetLevel}/5)\n  ${g.gapReason}`
    ),
    "",
    "QUICK WINS",
    ...result.quickWins.map(
      (q) => `• ${q.action} (${q.timeframe})\n  Impact: ${q.impact}`
    ),
    "",
    "90-DAY ROADMAP",
    ...result.roadmap.flatMap((phase) => [
      `${phase.phase}: ${phase.title}`,
      `Focus: ${phase.focus}`,
      ...phase.milestones.map((m) => `  ✓ ${m}`),
      "",
    ]),
    "",
    "RECOMMENDED RESOURCES",
    ...result.resources.map(
      (r) => `• [${r.type}] ${r.title} — ${r.platform} (${r.effort} effort)\n  ${r.why}`
    ),
  ];

  if (result.certifications.length) {
    lines.push(
      "",
      "CERTIFICATIONS",
      ...result.certifications.map((c) => `• ${c.name}: ${c.relevance}`)
    );
  }

  lines.push("", "MARKET INSIGHT", result.marketInsight);

  return lines.join("\n");
}
