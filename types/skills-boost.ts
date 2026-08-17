export type ExperienceLevel =
  | "entry"
  | "mid"
  | "senior"
  | "lead"
  | "executive";

export type LearningBudget = "free" | "paid" | "mixed";

export type SkillCategory = "technical" | "soft" | "domain" | "tools";

export type GapPriority = "critical" | "important" | "nice";

export interface SkillsBoostInput {
  targetRole: string;
  targetIndustry: string;
  experienceLevel: ExperienceLevel;
  currentSkills: string[];
  background: string;
  jobDescription: string;
  hoursPerWeek: number;
  budget: LearningBudget;
}

export interface SkillsBoostRequest extends SkillsBoostInput {}

export interface CategoryScores {
  technical: number;
  soft: number;
  domain: number;
  tools: number;
}

export interface SkillGap {
  skill: string;
  category: SkillCategory;
  currentLevel: number;
  targetLevel: number;
  priority: GapPriority;
  gapReason: string;
}

export interface QuickWin {
  action: string;
  impact: string;
  timeframe: string;
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  focus: string;
  milestones: string[];
  skills: string[];
}

export interface LearningResource {
  title: string;
  type: "course" | "certification" | "project" | "book" | "practice";
  platform: string;
  effort: "low" | "medium" | "high";
  why: string;
}

export interface CertificationPick {
  name: string;
  relevance: string;
  priority: GapPriority;
}

export interface SkillsBoostResponse {
  readinessScore: number;
  readinessLabel: string;
  summary: string;
  categoryScores: CategoryScores;
  existingStrengths: string[];
  skillGaps: SkillGap[];
  quickWins: QuickWin[];
  roadmap: RoadmapPhase[];
  resources: LearningResource[];
  certifications: CertificationPick[];
  marketInsight: string;
}

export const SKILLS_BOOST_INPUT_KEY = "careershield-skills-boost-input";
export const SKILLS_BOOST_RESULT_KEY = "careershield-skills-boost-result";

export const EMPTY_SKILLS_BOOST_INPUT: SkillsBoostInput = {
  targetRole: "",
  targetIndustry: "",
  experienceLevel: "mid",
  currentSkills: [],
  background: "",
  jobDescription: "",
  hoursPerWeek: 5,
  budget: "mixed",
};

export const EXPERIENCE_LABELS: Record<ExperienceLevel, string> = {
  entry: "Entry level (0–2 yrs)",
  mid: "Mid level (3–5 yrs)",
  senior: "Senior (6–10 yrs)",
  lead: "Lead / Staff (10+ yrs)",
  executive: "Executive / Director",
};

export const CATEGORY_LABELS: Record<SkillCategory, string> = {
  technical: "Technical",
  soft: "Leadership & Soft",
  domain: "Domain Knowledge",
  tools: "Tools & Platforms",
};

export const PRIORITY_STYLE: Record<
  GapPriority,
  { badge: string; label: string }
> = {
  critical: {
    badge: "border-accent-rose/40 bg-accent-rose/10 text-accent-rose",
    label: "Critical",
  },
  important: {
    badge: "border-accent-amber/40 bg-accent-amber/10 text-accent-amber",
    label: "Important",
  },
  nice: {
    badge: "border-white/15 bg-white/5 text-white/50",
    label: "Nice to have",
  },
};

export function readinessColor(score: number): string {
  if (score >= 80) return "text-accent-teal";
  if (score >= 60) return "text-accent-amber";
  return "text-accent-rose";
}

export function readinessRingColor(score: number): string {
  if (score >= 80) return "#2DD4BF";
  if (score >= 60) return "#FBBF24";
  return "#FB7185";
}

export function categoryBarColor(category: SkillCategory): string {
  const map: Record<SkillCategory, string> = {
    technical: "#818CF8",
    soft: "#2DD4BF",
    domain: "#FB923C",
    tools: "#60A5FA",
  };
  return map[category];
}
