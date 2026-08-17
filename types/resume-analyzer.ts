export interface AnalyzeResumeRequest {
  resumeText: string;
  targetRole: string;
  jobDescription: string;
}

export interface ResumeImprovement {
  issue: string;
  fix: string;
  priority: "high" | "medium" | "low";
}

export interface ResumeSectionScore {
  name: string;
  score: number;
  feedback: string;
}

export interface AnalyzeResumeResponse {
  overallScore: number;
  atsScore: number;
  summary: string;
  strengths: string[];
  improvements: ResumeImprovement[];
  keywordGaps: string[];
  formattingTips: string[];
  sections: ResumeSectionScore[];
}

export interface ResumeAnalyzerInput {
  resumeText: string;
  targetRole: string;
  jobDescription: string;
}

export const ANALYZER_INPUT_KEY = "careershield-resume-analyzer-input";
export const ANALYZER_RESULT_KEY = "careershield-resume-analyzer-result";

export const EMPTY_ANALYZER_INPUT: ResumeAnalyzerInput = {
  resumeText: "",
  targetRole: "",
  jobDescription: "",
};

export function scoreColor(score: number): string {
  if (score >= 80) return "text-accent-teal";
  if (score >= 60) return "text-accent-amber";
  return "text-accent-rose";
}

export function scoreRingColor(score: number): string {
  if (score >= 80) return "#2DD4BF";
  if (score >= 60) return "#FBBF24";
  return "#FB7185";
}
